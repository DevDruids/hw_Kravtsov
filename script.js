const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODg1ZTM5ZDA1OTRlMTI0NmNiNDUxMzIxYmM1MTQ0NiIsIm5iZiI6MTc4MjczMjM1MC42NTUsInN1YiI6IjZhNDI1NjNlYjU0NDIxNTE1MWQ4ZjE3YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HPRVvtO72OFOmzx6hZ2OzhTEJi3R2FVxPeWqlloLIJc'
  }
};

function goToMovie(movieId) {
  window.location.href = `movie.html?id=${movieId}`;
}

const movieWrapper = document.querySelector('.movie-wrapper');

const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');
const pageNumber = document.querySelector('#pageNumber');

let genresData = [];
let currentPage = 1;

fetch(
  'https://api.themoviedb.org/3/genre/movie/list?language=uk-UA',
  options
)
  .then(res => res.json())
  .then(data => {
    genresData = data.genres;
    loadMovies(currentPage);
  })
  .catch(err => console.error(err));

function loadMovies(page) {
  movieWrapper.innerHTML = '';

  fetch(
    `https://api.themoviedb.org/3/movie/top_rated?language=uk-UA&page=${page}`,
    options
  )
    .then(res => res.json())
    .then(data => {
      data.results.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie');

        let movieGenres = '';

        movie.genre_ids.forEach(id => {
          const genre = genresData.find(
            genre => genre.id === id
          );

          if (genre) {
            movieGenres += `
              <span class="movie-genre">
                ${genre.name}
              </span>
            `;
          }
        });

        movieCard.innerHTML = `
          <div 
            class="movie-poster" 
            onclick="goToMovie(${movie.id})"
          >
            <img 
              src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
              alt="${movie.title}"
            >
            <div class="genres">
              ${movieGenres}
            </div>
          </div>

          <h2>${movie.title}</h2>
        `;

        movieWrapper.appendChild(movieCard);
      });

      pageNumber.textContent = currentPage;

      if (currentPage <= 1) {
        prevBtn.classList.add('hidden')
      } else {
        prevBtn.classList.remove('hidden')
      }

      if (currentPage >= 500) {
        nextBtn.classList.add('hidden')
      } else {
        nextBtn.classList.remove('hidden')
      }
    })
    .catch(err => console.error(err));
}

prevBtn.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    loadMovies(currentPage);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < 500) {
    currentPage++;
    loadMovies(currentPage);
  }
});

const loadMoreBtn = document.querySelector('.loadMore-btn');

let loadMorePage = 1;

loadMoreBtn.addEventListener('click', () => {
  loadMorePage++;
  loadMoviesMore(loadMorePage);
});

function loadMoviesMore(page) {
  fetch(
    `https://api.themoviedb.org/3/movie/top_rated?language=uk-UA&page=${page}`,
    options
  )
    .then(res => res.json())
    .then(data => {
      data.results.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie');

        let movieGenres = '';

        movie.genre_ids.forEach(id => {
          const genre = genresData.find(
            genre => genre.id === id
          );

          if (genre) {
            movieGenres += `
              <span class="movie-genre">
                ${genre.name}
              </span>
            `;
          }
        });

        movieCard.innerHTML = `
          <div 
            class="movie-poster" 
            onclick="goToMovie(${movie.id})"
          >
            <img 
              src="https://image.tmdb.org/t/p/w500${movie.poster_path}" 
              alt="${movie.title}"
            >

            <div class="genres">
              ${movieGenres}
            </div>
          </div>

          <h2>${movie.title}</h2>
        `;

        movieWrapper.appendChild(movieCard);
      });

      if (loadMorePage >= 500) {
        loadMoreBtn.classList.add('hidden');
      }
    })
    .catch(err => console.error(err));
}

