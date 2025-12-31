const API_KEY = 'YOUR_GIPHY_API_KEY_HERE'; // Replace with your actual API key
const API_URL = 'https://api.giphy.com/v1/gifs/translate';

/**
 * Fetches a GIF from Giphy API based on search term
 * @param {string} searchTerm - The term to search for
 * @returns {Promise<string>} - Promise that resolves to the GIF URL
 */
export async function fetchGif(searchTerm) {
  // Construct the API URL with query parameters
  const url = `${API_URL}?api_key=${API_KEY}&s=${encodeURIComponent(searchTerm)}`;

  try {
    const response = await fetch(url);

    // Manually check if response is ok (status 200-299)
    if (!response.ok) {
      throw new Error(
        `HTTP error! Status: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();

    // Debug: Log the full response to see the structure
    console.log('API Response:', data);

    // Check if the API returned valid data
    if (!data.data) {
      throw new Error('No data returned from API');
    }

    if (!data.data.images) {
      throw new Error('No images found in response');
    }

    if (!data.data.images.original) {
      throw new Error('No original image format available');
    }

    if (!data.data.images.original.url) {
      throw new Error('No URL found in image data');
    }

    // Return the GIF URL
    return data.data.images.original.url;
  } catch (error) {
    // Re-throw the error to be handled by the caller
    console.error('Fetch error details:', error);
    throw new Error(`Failed to fetch GIF: ${error.message}`);
  }
}

/**
 * Displays error message to the user
 * @param {HTMLElement} errorElement - The element to display error in
 * @param {string} message - The error message
 */
export function displayError(errorElement, message) {
  errorElement.textContent = message;
  errorElement.style.display = 'block';

  // Hide error after 5 seconds
  setTimeout(() => {
    errorElement.style.display = 'none';
  }, 5000);
}

/**
 * Clears any displayed error message
 * @param {HTMLElement} errorElement - The element containing the error
 */
export function clearError(errorElement) {
  errorElement.textContent = '';
  errorElement.style.display = 'none';
}
