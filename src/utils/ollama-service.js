/**
 * Service to connect to Groq Cloud (via our own serverless function) for generating legal facts.
 */

export async function generateLegalFactsWithOllama(userDescription, contextData) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const response = await fetch('/api/generate-legal-facts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userDescription, contextData }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    if (data.hechos && Array.isArray(data.hechos) && data.hechos.length > 0) {
      return data.hechos;
    } else {
      throw new Error("Formato de respuesta inválido");
    }
  } catch (error) {
    console.error('Error al generar hechos:', error);
    throw error;
  }
}