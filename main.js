/**
 * Main orchestrator — state management, navigation, step rendering.
 * PeticiónYA MVP
 */

import { renderLanding, initLanding } from './src/steps/landing.js';
import { renderPersonalInfo, initPersonalInfo } from './src/steps/personal-info.js';
import { renderEpsSelector, initEpsSelector } from './src/steps/eps-selector.js';
import { renderProblemType, initProblemType } from './src/steps/problem-type.js';
import { renderDescription, initDescription } from './src/steps/description.js';
import { renderDetails, initDetails } from './src/steps/details.js';
import { renderPreview, initPreview } from './src/steps/preview.js';
import { renderDownload, initDownload } from './src/steps/download.js';
import { renderProgressBar, updateProgressBar } from './src/components/progress-bar.js';

// === State ===
const state = {
  currentStep: 0, // 0 = landing, 1-7 = wizard steps
  formData: {},
};

const app = document.getElementById('app');

// === Step definitions ===
const STEPS = {
  0: { render: renderLanding, init: initLandingStep, showProgress: false },
  1: { render: renderPersonalInfo, init: initStep1, showProgress: true },
  2: { render: renderEpsSelector, init: initStep2, showProgress: true },
  3: { render: renderProblemType, init: initStep3, showProgress: true },
  4: { render: renderDescription, init: initStep4, showProgress: true },
  5: { render: renderDetails, init: initStep5, showProgress: true },
  6: { render: renderPreview, init: initStep6, showProgress: true },
  7: { render: renderDownload, init: initStep7, showProgress: false },
};

// === Navigation ===
function goToStep(step) {
  state.currentStep = step;
  renderCurrentStep();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentStep() {
  const stepDef = STEPS[state.currentStep];
  if (!stepDef) return;

  // Build HTML
  let html = '';

  if (stepDef.showProgress) {
    html += renderProgressBar(state.currentStep, 7);
  }

  html += stepDef.render(state.formData);
  app.innerHTML = html;

  // Initialize step interactions
  stepDef.init();
}

// === Step initializers ===
function initLandingStep() {
  initLanding(() => goToStep(1));
}

function initStep1() {
  initPersonalInfo(
    (data) => {
      Object.assign(state.formData, data);
      goToStep(2);
    },
    () => goToStep(0)
  );
}

function initStep2() {
  initEpsSelector(
    (data) => {
      Object.assign(state.formData, data);
      goToStep(3);
    },
    () => goToStep(1),
    state.formData
  );
}

function initStep3() {
  initProblemType(
    (data) => {
      Object.assign(state.formData, data);
      goToStep(4);
    },
    () => goToStep(2),
    state.formData
  );
}

function initStep4() {
  initDescription(
    (data) => {
      Object.assign(state.formData, data);
      goToStep(5);
    },
    () => goToStep(3),
    state.formData
  );
}

function initStep5() {
  initDetails(
    (data) => {
      Object.assign(state.formData, data);
      goToStep(6);
    },
    () => goToStep(4)
  );
}

function initStep6() {
  initPreview(
    () => goToStep(7),
    () => goToStep(5)
  );
}

function initStep7() {
  initDownload(state.formData, () => {
    // Restart
    state.currentStep = 0;
    state.formData = {};
    renderCurrentStep();
  });
}

// === Boot ===
renderCurrentStep();
