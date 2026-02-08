let movies = [];

const grid = document.getElementById("movieGrid");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const ratingFilter = document.getElementById("ratingFilter");
const randomBtn = document.getElementById("randomBtn");

// Load movies
fetch("movies.json")
  .then(res => res.json())
  .then(data => {
    movies = data;
    renderMovies(movies);
  })
  .catch(err => console.error("Failed to load movies.json", err));

function renderMovies(list) {
  grid.innerHTML = "";

  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${movie.image}"
           alt="${movie.name}"
           onerror="this.src='https://via.placeholder.com/500x750?text=Poster+Unavailable'">
      <div class="movie-info">
        <h3>${movie.name}</h3>
        <p>${movie.genre} • ⭐ ${movie.rating}</p>
      </div>
    `;

    grid.appendChild(card);
  });
}

function getFilteredMovies() {
  return movies.filter(m =>
    m.name.toLowerCase().includes(searchInput.value.toLowerCase()) &&
    (genreFilter.value === "" || m.genre === genreFilter.value) &&
    (ratingFilter.value === "" || m.rating >= ratingFilter.value)
  );
}

function filterMovies() {
  renderMovies(getFilteredMovies());
}

// EVENTS
searchInput.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);
ratingFilter.addEventListener("change", filterMovies);

randomBtn.addEventListener("click", () => {
  const filtered = getFilteredMovies();
  if (filtered.length === 0) return;

  const randomMovie =
    filtered[Math.floor(Math.random() * filtered.length)];

  renderMovies([randomMovie]);
});
