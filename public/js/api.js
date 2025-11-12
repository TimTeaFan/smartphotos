/**
 * API service for communicating with the backend
 */

/**
 * Submit images to the backend for editing
 * @param {Object} useCase - The selected use case
 * @param {File[]} images - Array of image files
 * @returns {Promise<string>} Base64 encoded result image data URL
 */
export async function editImage(useCase, images) {
  const formData = new FormData();

  // Add use case data as JSON string
  formData.append('useCase', JSON.stringify(useCase));

  // Add both images
  images.forEach(image => {
    formData.append('images', image);
  });

  try {
    const response = await fetch('/api/edit-image', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to process image');
    }

    const data = await response.json();
    return data.resultImageUrl;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

/**
 * Health check
 * @returns {Promise<Object>} Health status
 */
export async function healthCheck() {
  try {
    const response = await fetch('/api/health');
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
}
