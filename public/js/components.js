import { USE_CASES, PhotoIcon } from './constants.js';

/**
 * Render the use case selector view
 * @param {Function} onSelect - Callback when a use case is selected
 * @returns {string} HTML string
 */
export function renderUseCaseSelector(onSelect) {
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="grid gap-6 md:grid-cols-2">
        ${USE_CASES.map(useCase => `
          <div class="use-case-card bg-dark-card border-2 border-dark-border rounded-xl p-6 cursor-pointer transition-all hover:border-brand-primary hover:shadow-xl hover:shadow-brand-primary/20 hover:scale-105"
               data-use-case-id="${useCase.id}">
            <div class="flex justify-center mb-4">
              ${useCase.icon}
            </div>
            <h3 class="text-xl font-semibold text-light-text mb-2 text-center">
              ${useCase.title}
            </h3>
            <p class="text-medium-text text-center">
              ${useCase.description}
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Add event listeners
  document.querySelectorAll('.use-case-card').forEach(card => {
    card.addEventListener('click', () => {
      const useCaseId = card.dataset.useCaseId;
      const useCase = USE_CASES.find(uc => uc.id === useCaseId);
      onSelect(useCase);
    });
  });
}

/**
 * Render the image uploader view
 * @param {Object} useCase - Selected use case
 * @param {Function} onGenerate - Callback when generate is clicked
 * @param {Function} onBack - Callback when back is clicked
 */
export function renderImageUploader(useCase, onGenerate, onBack) {
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="bg-dark-card border border-dark-border rounded-xl p-8">
        <h2 class="text-2xl font-bold text-light-text mb-2 text-center">
          ${useCase.title}
        </h2>
        <p class="text-medium-text mb-8 text-center">
          ${useCase.description}
        </p>

        <div class="space-y-6">
          ${useCase.imageLabels.map((label, index) => `
            <div class="image-uploader-item">
              <label class="block text-light-text font-medium mb-2">
                ${label}
              </label>
              <div class="border-2 border-dashed border-dark-border rounded-lg p-8 text-center hover:border-brand-primary transition-colors cursor-pointer"
                   id="upload-area-${index}">
                <input type="file"
                       accept="image/png,image/jpeg,image/jpg,image/webp"
                       class="hidden"
                       id="file-input-${index}"
                       data-index="${index}">
                <div class="upload-placeholder" id="placeholder-${index}">
                  ${PhotoIcon}
                  <p class="text-medium-text mt-4">Click to upload ${label}</p>
                  <p class="text-sm text-medium-text mt-2">PNG, JPG, or WEBP (max 10MB)</p>
                </div>
                <div class="hidden" id="preview-${index}">
                  <img src="" alt="Preview" class="max-h-64 mx-auto rounded-lg">
                  <p class="text-brand-primary mt-4 text-sm" id="filename-${index}"></p>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="flex gap-4 mt-8">
          <button id="back-button"
                  class="flex-1 px-6 py-3 border border-dark-border text-light-text rounded-lg hover:bg-dark-border transition-colors">
            Back
          </button>
          <button id="generate-button"
                  disabled
                  class="flex-1 px-6 py-3 bg-brand-primary text-white rounded-lg hover:bg-brand-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Generate
          </button>
        </div>
      </div>
    </div>
  `;

  // State to track uploaded files
  const uploadedFiles = [];

  // Add event listeners for file uploads
  useCase.imageLabels.forEach((_, index) => {
    const uploadArea = document.getElementById(`upload-area-${index}`);
    const fileInput = document.getElementById(`file-input-${index}`);
    const placeholder = document.getElementById(`placeholder-${index}`);
    const preview = document.getElementById(`preview-${index}`);

    uploadArea.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        // Validate file size
        if (file.size > 10 * 1024 * 1024) {
          showError('File size must be less than 10MB');
          return;
        }

        uploadedFiles[index] = file;

        // Show preview
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = preview.querySelector('img');
          img.src = event.target.result;
          placeholder.classList.add('hidden');
          preview.classList.remove('hidden');
          document.getElementById(`filename-${index}`).textContent = file.name;

          // Check if all files are uploaded
          if (uploadedFiles.filter(Boolean).length === useCase.imageLabels.length) {
            document.getElementById('generate-button').disabled = false;
          }
        };
        reader.readAsDataURL(file);
      }
    });
  });

  // Add button event listeners
  document.getElementById('back-button').addEventListener('click', onBack);
  document.getElementById('generate-button').addEventListener('click', () => {
    onGenerate(uploadedFiles);
  });
}

/**
 * Render the result display view
 * @param {string} resultImageUrl - Base64 encoded result image
 * @param {Function} onReset - Callback when start over is clicked
 */
export function renderResultDisplay(resultImageUrl, onReset) {
  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="bg-dark-card border border-dark-border rounded-xl p-8">
        <h2 class="text-2xl font-bold text-light-text mb-6 text-center">
          Your Edited Image
        </h2>

        <div class="mb-8">
          <img src="${resultImageUrl}"
               alt="Edited result"
               class="w-full rounded-lg shadow-lg">
        </div>

        <div class="flex gap-4">
          <button id="download-button"
                  class="flex-1 px-6 py-3 bg-brand-primary text-white rounded-lg hover:bg-brand-secondary transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </button>
          <button id="reset-button"
                  class="flex-1 px-6 py-3 border border-dark-border text-light-text rounded-lg hover:bg-dark-border transition-colors">
            Start Over
          </button>
        </div>
      </div>
    </div>
  `;

  // Add event listeners
  document.getElementById('download-button').addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = resultImageUrl;
    link.download = `edited-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  document.getElementById('reset-button').addEventListener('click', onReset);
}

/**
 * Show loading overlay
 */
export function showLoading() {
  document.getElementById('loading-overlay').classList.remove('hidden');
}

/**
 * Hide loading overlay
 */
export function hideLoading() {
  document.getElementById('loading-overlay').classList.add('hidden');
}

/**
 * Show error toast
 * @param {string} message - Error message to display
 */
export function showError(message) {
  const errorToast = document.getElementById('error-toast');
  const errorMessage = document.getElementById('error-message');
  errorMessage.textContent = message;
  errorToast.classList.remove('hidden');

  // Auto hide after 5 seconds
  setTimeout(() => {
    hideError();
  }, 5000);
}

/**
 * Hide error toast
 */
export function hideError() {
  document.getElementById('error-toast').classList.add('hidden');
}

// Make hideError globally available for the inline onclick handler
window.hideError = hideError;
window.showError = showError;
