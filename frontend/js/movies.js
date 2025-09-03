// js/movies.js
import { getMovies } from "./api.js";

document.addEventListener("DOMContentLoaded", async () => {
  const moviesContainer = document.getElementById("movies-list");
  const errorMsg = document.getElementById("moviesError");

  try {
    const token = localStorage.getItem("token");
    const response = await getMovies(token);

    const movies = Array.isArray(response) 
      ? response 
      : response?.movies || [];

    if (!movies.length) {
      moviesContainer.innerHTML = "<p>No hay películas disponibles.</p>";
      return;
    }

    moviesContainer.innerHTML = movies.map(movie => `
      <div class="movie-card">
        <h3>${movie.title || "Sin título"}</h3>
        <p><strong>Género:</strong> ${movie.genre || movie.gender || movie.category || "N/A"}</p>
        <p><strong>Año:</strong> ${movie.year || "N/A"}</p>
        <p><strong>Aprobada:</strong> ${movie.approved ? "✅ Sí" : "❌ No"}</p>
        <a href="movie-detail.html?id=${movie._id}" class="btn">Ver detalle</a>
      </div>
    `).join("");
  } catch (error) {
    console.error("❌ Error al cargar películas:", error);
    errorMsg.textContent = "❌ Error al cargar las películas. Intenta nuevamente.";
  }
});
