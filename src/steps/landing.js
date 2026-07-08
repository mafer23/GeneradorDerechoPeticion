/**
 * Landing / Hero page
 */

export function renderLanding() {
  return `
    <div class="landing-container">
      <div class="hero">
        <div class="hero-badge">
          <span>⚡</span>
          <span>Basado en la Ley 1755 de 2015</span>
        </div>

        <h1>
          Tu EPS te negó algo?<br/>
          <span class="gradient-text">Hacé valer tu derecho.</span>
        </h1>

        <p class="hero-description">
          Generá tu derecho de petición en menos de 5 minutos. 
          Documento legal listo para radicar ante tu EPS. 
          Sin abogado. Sin complicaciones.
        </p>

        <div class="hero-features">
          <div class="hero-feature stagger-item">
            <span class="hero-feature-icon">📋</span>
            <span>Preguntas guiadas — no necesitás saber de leyes</span>
          </div>
          <div class="hero-feature stagger-item">
            <span class="hero-feature-icon">📄</span>
            <span>Documento legal con formato correcto</span>
          </div>
          <div class="hero-feature stagger-item">
            <span class="hero-feature-icon">📍</span>
            <span>Te dice dónde y cómo radicarlo</span>
          </div>
          <div class="hero-feature stagger-item">
            <span class="hero-feature-icon">⏰</span>
            <span>Calcula cuándo deben responderte</span>
          </div>
        </div>

        <div class="hero-cta">
          <button class="btn btn-primary btn-lg pulse" id="btn-start">
            <span class="btn-icon">⚡</span>
            Generar mi derecho de petición
          </button>
        </div>

        <div class="hero-disclaimer">
          ⚖️ Este servicio genera documentos estandarizados basados en información pública 
          y la Ley 1755 de 2015. No constituye asesoría legal individualizada. 
          Para situaciones complejas, consulte con un abogado.
        </div>
      </div>
    </div>
  `;
}

export function initLanding(onStart) {
  const btn = document.getElementById('btn-start');
  if (btn) {
    btn.addEventListener('click', onStart);
  }
}
