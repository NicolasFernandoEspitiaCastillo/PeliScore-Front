// js/movie-detail.js
import { apiRequest } from "./api.js";

document.addEventListener("DOMContentLoaded", async () => {
  const detailContainer = document.getElementById("movieDetailContainer");
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("id");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!movieId) {
    detailContainer.innerHTML = "<p>❌ No se encontró la película.</p>";
    return;
  }

  try {
    const movie = await apiRequest(`movies/${movieId}`, "GET", null, token);

    if (!movie || Object.keys(movie).length === 0) {
      detailContainer.innerHTML = "<p>⚠ Película no encontrada.</p>";
      return;
    }

    // Construcción del detalle
    let html = `
      <div class="movie-card-detail">
        <h2>${movie.title || "Sin título"}</h2>
        <p><strong>🎭 Género:</strong> ${movie.genre || "N/A"}</p>
        <p><strong>📅 Año:</strong> ${movie.year || "N/A"}</p>
        <p><strong>📝 Descripción:</strong> ${movie.description || "No disponible"}</p>
        <p><strong>🎬 Director:</strong> ${movie.director || "No registrado"}</p>
        <p><strong>⏳ Duración:</strong> ${movie.duration || "No especificada"}</p>
        <a href="movies.html" class="btn">⬅ Volver al listado</a>
    `;

    // Si el usuario es admin, añadimos acciones
    if (user.role === "admin") {
      html += `
        <div class="admin-actions">
          <button id="editMovieBtn" class="btn-warning">✏ Editar</button>
          <button id="deleteMovieBtn" class="btn-danger">🗑 Eliminar</button>
        </div>
      `;
    }

    html += "</div>";
    detailContainer.innerHTML = html;

    // Eventos para admin
    if (user.role === "admin") {
      document.getElementById("editMovieBtn").addEventListener("click", () => {
        window.location.href = `edit-movie.html?id=${movieId}`;
      });

      document.getElementById("deleteMovieBtn").addEventListener("click", async () => {
        if (confirm("⚠ ¿Seguro que quieres eliminar esta película?")) {
          try {
            await apiRequest(`movies/${movieId}`, "DELETE", null, token);
            alert("✅ Película eliminada con éxito.");
            window.location.href = "movies.html";
          } catch (err) {
            alert("❌ Error al eliminar la película.");
            console.error(err);
          }
        }
      });
    }
  } catch (error) {
    console.error("Error al obtener detalles de la película:", error);
    detailContainer.innerHTML = "<p>⚠ Error al cargar la película.</p>";
  }
});
