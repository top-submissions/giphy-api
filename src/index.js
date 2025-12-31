import './css/styles.css';
import { fetchGif, displayError, clearError } from './modules/apiLogic.js';

// DOM elements
const img = document.getElementById('gifImage');
const searchInput = document.getElementById('searchInput');
const fetchBtn = document.getElementById('fetchBtn');
const errorMessage = document.getElementById('errorMessage');
