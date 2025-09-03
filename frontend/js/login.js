// js/login.js
import { loginUser } from "./api.js";

const form = document.getElementById("loginForm");
const errorMsg = document.getElementById("loginError");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  try {
    const data = await loginUser({ email, password });

    if (data.token) {
      // Guardar token en localStorage
      localStorage.setItem("token", data.token);

      alert("✅ Login exitoso");
      window.location.href = "movies.html";
    } else {
      errorMsg.textContent = data.message || "❌ Error al iniciar sesión.";
    }
  } catch (error) {
    console.error("❌ Error en login:", error.message);
    errorMsg.textContent = "❌ Hubo un problema con la conexión.";
  }
});
