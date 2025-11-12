import { editImage } from './api.js';
import {
  renderUseCaseSelector,
  renderImageUploader,
  renderResultDisplay,
  showLoading,
  hideLoading,
  showError
} from './components.js';

/**
 * Application state
 */
const state = {
  step: 'select', // 'select' | 'upload' | 'result'
  selectedUseCase: null,
  resultImageUrl: null,
};

/**
 * Update step indicator in the UI
 */
function updateStepIndicator() {
  const stepText = document.getElementById('step-text');
  const stepDescription = document.getElementById('step-description');

  switch (state.step) {
    case 'select':
      stepText.textContent = 'Step 1 of 3';
      stepDescription.textContent = 'Choose your editing use case';
      break;
    case 'upload':
      stepText.textContent = 'Step 2 of 3';
      stepDescription.textContent = 'Upload your images';
      break;
    case 'result':
      stepText.textContent = 'Step 3 of 3';
      stepDescription.textContent = 'Download your edited image';
      break;
  }
}

/**
 * Navigate to a specific step
 * @param {string} step - Step name
 */
function navigateTo(step) {
  state.step = step;
  updateStepIndicator();
  render();
}

/**
 * Handle use case selection
 * @param {Object} useCase - Selected use case
 */
function handleUseCaseSelect(useCase) {
  state.selectedUseCase = useCase;
  navigateTo('upload');
}

/**
 * Handle image generation
 * @param {File[]} images - Uploaded image files
 */
async function handleGenerate(images) {
  try {
    showLoading();

    const resultImageUrl = await editImage(state.selectedUseCase, images);
    state.resultImageUrl = resultImageUrl;

    hideLoading();
    navigateTo('result');
  } catch (error) {
    hideLoading();
    showError(error.message || 'Failed to process images. Please try again.');
    console.error('Error generating image:', error);
  }
}

/**
 * Handle back button
 */
function handleBack() {
  navigateTo('select');
}

/**
 * Handle reset/start over
 */
function handleReset() {
  state.selectedUseCase = null;
  state.resultImageUrl = null;
  navigateTo('select');
}

/**
 * Render the current view based on state
 */
function render() {
  const content = document.getElementById('content');

  // Add fade-in animation
  content.classList.remove('animate-fade-in');
  void content.offsetWidth; // Trigger reflow
  content.classList.add('animate-fade-in');

  switch (state.step) {
    case 'select':
      renderUseCaseSelector(handleUseCaseSelect);
      break;
    case 'upload':
      renderImageUploader(state.selectedUseCase, handleGenerate, handleBack);
      break;
    case 'result':
      renderResultDisplay(state.resultImageUrl, handleReset);
      break;
  }
}

/**
 * Initialize the application
 */
function init() {
  console.log('SmartPhotos app initialized');
  updateStepIndicator();
  render();
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
