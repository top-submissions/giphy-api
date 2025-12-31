import './css/styles.css';
import { fetchGif, displayError, clearError } from './modules/apiLogic.js';

// DOM elements
const img = document.getElementById('gifImage');
const searchInput = document.getElementById('searchInput');
const fetchBtn = document.getElementById('fetchBtn');
const errorMessage = document.getElementById('errorMessage');

/**
 * Fetches and displays a new GIF based on the search term
 */
async function getNewGif() {
  const searchTerm = searchInput.value.trim();

  // Validate search input
  if (!searchTerm) {
    displayError(errorMessage, 'Please enter a search term!');
    return;
  }

  // Clear any previous errors
  clearError(errorMessage);

  // Show loading state
  fetchBtn.textContent = 'Loading...';
  fetchBtn.disabled = true;

  try {
    // Fetch the GIF URL
    const gifUrl = await fetchGif(searchTerm);

    // Update the image source
    img.src = gifUrl;
    img.alt = `GIF about ${searchTerm}`;
  } catch (error) {
    // Handle errors (network errors, 404s, invalid responses, etc.)
    console.error('Error fetching GIF:', error);
    displayError(errorMessage, error.message);

    // Clear the image on error
    img.src = '#';
    img.alt = 'Failed to load GIF';
  } finally {
    // Reset button state
    fetchBtn.textContent = 'Get New GIF';
    fetchBtn.disabled = false;
  }
}

// Event listeners
fetchBtn.addEventListener('click', getNewGif);

// Allow Enter key to trigger search
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    getNewGif();
  }
});

// Load initial GIF on page load with default search term
window.addEventListener('DOMContentLoaded', () => {
  searchInput.value = 'cats';
  getNewGif();
});
