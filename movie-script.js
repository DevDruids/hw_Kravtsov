const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxODg1ZTM5ZDA1OTRlMTI0NmNiNDUxMzIxYmM1MTQ0NiIsIm5iZiI6MTc4MjczMjM1MC42NTUsInN1YiI6IjZhNDI1NjNlYjU0NDIxNTE1MWQ4ZjE3YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HPRVvtO72OFOmzx6hZ2OzhTEJi3R2FVxPeWqlloLIJc'
  }
};

const movieWrapper = document.querySelector('.movie-wrapper');
const backBtn = document.querySelector('.back-btn');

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

backBtn.addEventListener('click', () => {
  window.location.href = 'index.html'
})