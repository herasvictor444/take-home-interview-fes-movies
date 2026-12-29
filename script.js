const API_KEY = '66917976'
// secrets and keys are in all caps 
const searchForm = document.querySelector('#searchForm')
const searchInput = document.querySelector('#searchInput')
const resultsInfo = document.querySelector('#resultsInfo')
const sortSelect = document.querySelector('#sortSelect')
const moviesGrid = document.querySelector('#moviesGrid')
const posterPlaceholder = document.querySelector('.movie-card__poster-placeholder')

let currentMovies = []

// fetch movies from API
searchForm.addEventListener('submit', (e) => {
  // submit is the event we're listening for
  // e is short for event
  e.preventDefault()
  const searchTerm = searchInput.value.trim()
  // .trim() trims extra spaces that appear before and/or after the value 
  if (searchTerm) {
    fetchMovies(searchTerm)
  }
})

async function fetchMovies(searchTerm) {
  const fetchResponse = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`)
  const data = await fetchResponse.json()

  resultsInfo.textContent = `Showing results for: ${searchTerm}`

  if (!data.Response) {
    moviesGrid.innerHTML = '<p>No results</p>'
    currentMovies = []
  } else {
    currentMovies = data.Search
    sortSelect.value = 'default'
    displayMovies(currentMovies)
  }
}

function displayMovies(movies) {
  const movieResults = movies.map((movie) => {
    const poster = movie.Poster !== 'N/A' ? movie.Poster : ''

    return `
      <div class="movie-card">
          <img
            class="movie-card__img"
            src="${poster}"
            alt="${movie.Title}"
          />
          <h2 class="movie-card__title">${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </div>
    `
  }).join('')

  moviesGrid.innerHTML = movieResults
}