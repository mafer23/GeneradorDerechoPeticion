# PeticiónYA - Generador de Derechos de Petición

PeticiónYA es una aplicación web enfocada en resolver uno de los dolores más comunes en el sistema de salud colombiano: generar de forma rápida, gratuita y legalmente válida **Derechos de Petición para EPS** (citas negadas, medicamentos no entregados, autorizaciones represadas, etc.).

## 🎯 ¿Para qué es el proyecto?

El sistema de salud suele poner barreras administrativas a los pacientes. La ley colombiana (Art. 23 de la Constitución y Ley 1755 de 2015) permite a los ciudadanos exigir sus derechos mediante un Derecho de Petición, pero la mayoría de las personas no saben cómo redactarlo ni qué leyes citar. 

Este proyecto democratiza el acceso a la justicia administrativa. A través de un asistente paso a paso (Wizard), el usuario cuenta su historia con sus propias palabras, y el sistema genera automáticamente un documento en PDF listo para radicar, con la estructura legal exacta que obliga a la EPS a responder en un plazo de 15 días hábiles.

## 🚀 Beneficios Principales

- **Fricción Cero:** Sin registros, sin logins complejos. El usuario entra y en 3 minutos tiene su documento.
- **Seguridad Legal:** A diferencia de ChatGPT, la estructura del documento (encabezado, fundamentos de ley, peticiones formales) es **estrictamente determinística**. Nunca se inventa una ley que no existe.
- **Redacción con Inteligencia Artificial:** Opcionalmente, cuenta con integración de un Agente IA local que transforma la historia informal del usuario ("Fui al médico y me trataron mal") en "Hechos" formales y redactados como un abogado.
- **Privacidad Total:** Todo ocurre en el navegador del usuario. El PDF se genera localmente (*client-side*) usando las herramientas del navegador. Ningún dato sensible de salud viaja a servidores de terceros, a menos que se use la IA local (que procesa los datos en la propia computadora del usuario).
- **Cálculo de Días Hábiles:** El sistema incluye un algoritmo que calcula festivos en Colombia (Ley Emiliani) para informarle al usuario exactamente qué día vence el plazo de su EPS para responder.

## 🛠️ Tecnologías Utilizadas

El MVP fue construido priorizando la velocidad de carga, la simplicidad y la independencia de servidores costosos (Arquitectura Serverless/Client-Side).

* **Frontend Framework:** Vite + Vanilla JavaScript. (Elegido por su ligereza y extrema velocidad sin la complejidad de frameworks pesados para un MVP).
* **Estructura y Estilos:** HTML5 semántico y CSS3 puro con variables y principios de Glassmorphism moderno. Diseño adaptativo (Responsive).
* **Generación de Documentos:** `jsPDF` para construir y renderizar el documento legal en formato Carta directamente en el navegador, controlando saltos de página y márgenes legales.
* **Inteligencia Artificial:** Integración con **Ollama** (ej. `llama3.2:1b`) para el procesamiento local de lenguaje natural (NLP) a través de su API REST, garantizando costo cero por token y privacidad absoluta.

## ⚙️ Cómo ejecutar el proyecto localmente

1. Clonar el repositorio.
2. Instalar las dependencias de Node.js:
   ```bash
   npm install
   ```
3. (Opcional) Para la IA, iniciar el servidor de Ollama habilitando CORS:
   ```bash
   OLLAMA_ORIGINS="*" ollama serve
   ```
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abrir `http://localhost:3000` en tu navegador.
