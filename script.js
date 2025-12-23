/**
 * Movie Search App
 * Uses OMDb API to search for movies
 */

// OMDb API Configuration
const API_KEY = 'b9a5e69d'; // Free demo key
const API_URL = 'https://www.omdbapi.com/';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const resultsEl = document.getElementById('results');

/**
 * Show loading state
 */
function showLoading() {
    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    resultsEl.innerHTML = '';
}

/**
 * Hide loading state
 */
function hideLoading() {
    loadingEl.classList.add('hidden');
}

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    resultsEl.innerHTML = '';
}

/**
 * Hide error message
 */
function hideError() {
    errorEl.classList.add('hidden');
}

/**
 * Create movie card HTML
 * @param {Object} movie - Movie data from API
 * @returns {string} HTML string for movie card
 */
function createMovieCard(movie) {
    const posterContent = movie.Poster && movie.Poster !== 'N/A' 
        ? `<img src="${movie.Poster}" alt="${movie.Title} poster" loading="lazy">`
        : `<div class="no-poster">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                <line x1="7" y1="2" x2="7" y2="22"></line>
                <line x1="17" y1="2" x2="17" y2="22"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
            </svg>
            <span>No Poster</span>
           </div>`;

    return `
        <article class="movie-card" data-imdb="${movie.imdbID}">
            <div class="movie-card-inner">
                <div class="movie-poster">
                    ${posterContent}
                </div>
                <div class="movie-info">
                    <h3 class="movie-title">${movie.Title}</h3>
                    <div class="movie-meta">
                        <span class="movie-year">${movie.Year}</span>
                        <span class="movie-type">${movie.Type}</span>
                    </div>
                </div>
            </div>
        </article>
    `;
}

/**
 * Display movies in the results container
 * @param {Array} movies - Array of movie objects
 */
function displayMovies(movies) {
    hideError();
    resultsEl.innerHTML = movies.map(createMovieCard).join('');
}

/**
 * Search for movies using OMDb API
 * @param {string} query - Search query
 */
async function searchMovies(query) {
    // Validate input
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
        showError('Please enter a movie title to search.');
        return;
    }

    showLoading();

    try {
        // Make API request
        const response = await fetch(
            `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(trimmedQuery)}`
        );

        // Check if request was successful
        if (!response.ok) {
            throw new Error('Network error. Please check your connection.');
        }

        const data = await response.json();

        // Handle API response
        if (data.Response === 'True') {
            displayMovies(data.Search);
        } else {
            // API returned an error (e.g., "Movie not found!")
            showError(data.Error || 'No movies found. Try a different search term.');
        }
    } catch (error) {
        console.error('Search error:', error);
        showError('Something went wrong. Please try again later.');
    } finally {
        hideLoading();
    }
}

/**
 * Handle search button click
 */
function handleSearch() {
    searchMovies(searchInput.value);
}

/**
 * Handle Enter key press in search input
 * @param {KeyboardEvent} event 
 */
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        handleSearch();
    }
}

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', handleKeyPress);

// Focus search input on page load
window.addEventListener('load', () => {
    searchInput.focus();
});
