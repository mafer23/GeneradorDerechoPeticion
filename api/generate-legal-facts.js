export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    const { userDescription, contextData } = req.body;

    const prompt = `Eres un abogado experto en tutelas y derechos de petición en Colombia.
Tu tarea es convertir la siguiente historia de un paciente en una lista de "Hechos" formales, numerados y en primera persona, listos para ser insertados en un Derecho de Petición.

Historia del paciente:
"${userDescription}"

Contexto adicional:
- EPS: ${contextData.epsName || 'La EPS'}
- Petición específica (si la hay): ${contextData.specificRequest || 'No especificada'}
- ¿Tiene orden médica?: ${contextData.tieneOrden === 'si' ? 'Sí' : 'No'}

Reglas estrictas:
1. Redacta en primera persona del singular ("Soy", "Fui", "Solicité").
2. Usa lenguaje formal, jurídico, pero claro.
3. Menciona la EPS por su nombre si está disponible.
4. Si el paciente tiene orden médica, asegúrate de incluirlo en los hechos.
5. Devuelve EXCLUSIVAMENTE un JSON con el siguiente formato, sin texto adicional antes ni después:
{"hechos": ["Primer hecho formal...", "Segundo hecho formal..."]}`;

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.3,
                response_format: { type: 'json_object' }
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`Groq error ${response.status}: ${errText}`);
        }

        const data = await response.json();
        const raw = data.choices[0].message.content;
        const result = JSON.parse(raw);

        if (!result.hechos || !Array.isArray(result.hechos)) {
            throw new Error('Formato inválido desde Groq');
        }

        return res.status(200).json({ hechos: result.hechos });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Error generando los hechos' });
    }
}