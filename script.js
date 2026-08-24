const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODg1ZTM5ZDA1OTRlMTI0NmNiNDUxMzIxYmM1MTQ0NiIsIm5iZiI6MTc4MjczMjM1MC42NTUsInN1YiI6IjZhNDI1NjNlYjU0NDIxNTE1MWQ4ZjE3YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HPRVvtO72OFOmzx6hZ2OzhTEJi3R2FVxPeWqlloLIJc'
  }
};

const movieWrapper = document.querySelector('.movie-wrapper');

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
    })
    .catch(err => console.error(err));
}

window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;

  if (scrollPosition >= pageHeight - 300) {
    currentPage++;
    loadMovies(currentPage);
  }
});