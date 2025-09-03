// js/api.js
const API_URL = "http://localhost:4000/api"; // Asegúrate que coincide con tu backend

// 🔹 Función genérica para requests
export async function apiRequest(endpoint, method = "GET", body = null, token = null) {
  try {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (token) {
      options.headers["Authorization"] = `Bearer ${token}`;
    }

    if (body) {
      options.body = JSON.stringify(body);
    }

    const res = await fetch(`${API_URL}/${endpoint}`, options);

    let data;
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (!res.ok) {
      throw new Error(data.message || `Error ${res.status}: ${res.statusText}`);
    }

    return data;
  } catch (error) {
    console.error(`❌ Error en ${method} ${API_URL}/${endpoint}:`, error.message);
    throw error;
  }
}

/* ============================
   🔹 AUTENTICACIÓN
============================ */
export function registerUser(userData) {
  return apiRequest("auth/register", "POST", userData);
}

export function loginUser(credentials) {
  return apiRequest("auth/login", "POST", credentials);
}

/* ============================
   🔹 PELÍCULAS
============================ */
export function getMovies(token) {
  return apiRequest("movies", "GET", null, token);
}

export function getMovieById(id, token) {
  return apiRequest(`movies/${id}`, "GET", null, token);
}

export function createMovie(movieData, token) {
  return apiRequest("movies", "POST", movieData, token);
}

export function updateMovie(id, movieData, token) {
  return apiRequest(`movies/${id}`, "PUT", movieData, token);
}

export function deleteMovieById(id, token) {
  return apiRequest(`movies/${id}`, "DELETE", null, token);
}

/* ============================
   🔹 RESEÑAS Y RATINGS
============================ */
export function getReviews(movieId, token) {
  return apiRequest(`movies/${movieId}/reviews`, "GET", null, token);
}

export function createReview(movieId, reviewData, token) {
  return apiRequest(`movies/${movieId}/reviews`, "POST", reviewData, token);
}

export function updateReview(movieId, reviewId, reviewData, token) {
  return apiRequest(`movies/${movieId}/reviews/${reviewId}`, "PUT", reviewData, token);
}

export function deleteReview(movieId, reviewId, token) {
  return apiRequest(`movies/${movieId}/reviews/${reviewId}`, "DELETE", null, token);
}

export function likeReview(movieId, reviewId, token) {
  return apiRequest(`movies/${movieId}/reviews/${reviewId}/like`, "POST", null, token);
}

export function dislikeReview(movieId, reviewId, token) {
  return apiRequest(`movies/${movieId}/reviews/${reviewId}/dislike`, "POST", null, token);
}

/* ============================
   🔹 ADMIN (Usuarios)
============================ */
export function getUsers(token) {
  return apiRequest("users", "GET", null, token);
}

export function updateUser(id, userData, token) {
  return apiRequest(`users/${id}`, "PUT", userData, token);
}

export function deleteUser(id, token) {
  return apiRequest(`users/${id}`, "DELETE", null, token);
}
