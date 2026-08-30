const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODg1ZTM5ZDA1OTRlMTI0NmNiNDUxMzIxYmM1MTQ0NiIsIm5iZiI6MTc4MjczMjM1MC42NTUsInN1YiI6IjZhNDI1NjNlYjU0NDIxNTE1MWQ4ZjE3YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HPRVvtO72OFOmzx6hZ2OzhTEJi3R2FVxPeWqlloLIJc'
  }
};

const movieWrapper = document.querySelector('.movie-wrapper');

const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');
const pageNumber = document.querySelector('#pageNumber');
const loadMoreBtn = document.querySelector('.loadMore-btn');

let genresData = [];
let currentPage = 1;
let loadMorePage = 1;
let maxPage = 500;
let minPage = 1;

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

      if (currentPage <= minPage) {
        prevBtn.classList.add('hidden');
      } else {
        prevBtn.classList.remove('hidden');
      }

      if (currentPage >= maxPage) {
        nextBtn.classList.add('hidden');
      } else {
        nextBtn.classList.remove('hidden');
      }

      if (loadMorePage >= maxPage) {
        loadMoreBtn.classList.add('hidden');
      }
    })
    .catch(err => console.error(err));
}

prevBtn.addEventListener('click', () => {
  if (currentPage > minPage) {
    currentPage--;
    loadMovies(currentPage);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < maxPage) {
    currentPage++;
    loadMovies(currentPage);
  }
});

// loadMoreBtn.addEventListener('click', () => {
//   loadMorePage++;
//   loadMovies(loadMorePage);
// });

function goToMovie(movieId) {
  document.body.innerHTML = '';

  const moviePage = document.createElement('div');
  moviePage.classList.add('movie-page');

  moviePage.innerHTML = `
    <button class="backBtn">
    <i class="bi bi-arrow-left"></i>
    Назад
    </button>
  `;

  document.body.appendChild(moviePage);

  document.querySelector('.backBtn').addEventListener('click', () => {
    document.body.innerHTML = `
      <div class="wrapper">

        <div class="movie-wrapper"></div>

        <div class="pagination">
          <button id="prevBtn">Попередня</button>
          <span id="pageNumber">${currentPage}</span>
          <button id="nextBtn">Наступна</button>
        </div>

        <button class="loadMore-btn">Завантажити ще</button>

      </div>
    `;

    movieWrapper = document.querySelector('.movie-wrapper');
    pageNumber = document.querySelector('#pageNumber');
    prevBtn = document.querySelector('#prevBtn');
    nextBtn = document.querySelector('#nextBtn');
    loadMoreBtn = document.querySelector('.loadMore-btn');

    loadMovies(currentPage);
  });

  fetch(
    `https://api.themoviedb.org/3/movie/${movieId}?language=uk-UA`,
    options
  )
    .then(res => res.json())
    .then(movie => {
      moviePage.innerHTML = `
        <div class="container movie-details-container">
    
          <button class="backBtn btn btn-outline-light">
            ← Назад
          </button>
    
          <div class="movie-details">
    
            <div class="movie-details-poster">
              <img
                src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                alt="${movie.title}"
              >
            </div>
    
            <div class="movie-details-info">
    
              <div class="movie-title-row">
                <h1>${movie.title}</h1>
              </div>
              
              <p class="movie-original-title">
                ${movie.original_title}
              </p>
              
              <div class="movie-meta">
              
                <span class="movie-rating">
                  ★ ${movie.vote_average.toFixed(1)}
                </span>
              
                <span>
                  📅 ${movie.release_date}
                </span>
              
                <span>
                  ⏱ ${movie.runtime} хв.
                </span>
              
              </div>
              
              <div class="movie-description">
                <h3>Опис</h3>
              
                <p>
                  ${movie.overview || 'Опис відсутній'}
                </p>
              </div>
              
            </div>
              
          </div>
              
        </div>
      `;

      document.querySelector('.backBtn').addEventListener('click', () => {
        location.reload();
      });
    })
}
