import { getMovies, createMovie, updateMovie, deleteMovieById } from "./api.js";

const moviesTable = document.getElementById("moviesTable");
const movieForm = document.getElementById("movieForm");
const movieId = document.getElementById("movieId");
const title = document.getElementById("title");
const genre = document.getElementById("genre");
const year = document.getElementById("year");

// 🔹 Cargar películas al iniciar
async function loadMovies() {
  try {
    const movies = await getMovies(); // usa api.js
    moviesTable.innerHTML = movies.map(m => `
      <tr>
        <td>${m.title}</td>
        <td>${m.genre}</td>
        <td>${m.year}</td>
        <td>
          <button onclick="editMovie('${m._id}', '${m.title}', '${m.genre}', ${m.year})">Editar</button>
          <button onclick="deleteMovie('${m._id}')">Eliminar</button>
        </td>
      </tr>
    `).join("");
  } catch (err) {
    console.error("❌ Error cargando películas:", err);
  }
}

// 🔹 Guardar (crear/editar)
movieForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    title: title.value.trim(),
    genre: genre.value.trim(),
    year: parseInt(year.value)
  };

  try {
    if (movieId.value) {
      await updateMovie(movieId.value, data); // usa api.js
    } else {
      await createMovie(data); // usa api.js
    }
  } catch (err) {
    console.error("❌ Error guardando película:", err);
  }

  movieForm.reset();
  movieId.value = "";
  loadMovies();
});

// 🔹 Editar
window.editMovie = function (id, t, g, y) {
  movieId.value = id;
  title.value = t;
  genre.value = g;
  year.value = y;
};

// 🔹 Eliminar
window.deleteMovie = async function (id) {
  if (confirm("¿Seguro de eliminar esta película?")) {
    try {
      await deleteMovieById(id); // usa api.js
      loadMovies();
    } catch (err) {
      console.error("❌ Error eliminando película:", err);
    }
  }
};

// Inicializar
loadMovies();
