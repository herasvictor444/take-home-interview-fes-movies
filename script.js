const API_KEY = '66917976'
const searchForm = document.querySelector('#searchForm')
const searchInput = document.querySelector('#searchInput')
const resultsInfo = document.querySelector('#resultsInfo')
const sortSelect = document.querySelector('#sortSelect')
const moviesGrid = document.querySelector('#moviesGrid')

let currentMovies = []

// fetch movies from API 
async function fetchMovies(searchTerm) {
  const fetching = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`)
  const data = await fetching.json()
}

console.log(fetchMovies())