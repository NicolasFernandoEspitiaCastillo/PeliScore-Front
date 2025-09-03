// js/register.js
import { registerUser } from "./api.js";

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("registerUsername").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    const data = await registerUser({ username, email, password });

    if (data.message) {
      alert(data.message);
      window.location.href = "login.html";
    } else {
      document.getElementById("registerError").textContent =
        data.error || "Error en el registro.";
    }
  } catch (error) {
    console.error("Error en registro:", error);
    document.getElementById("registerError").textContent =
      "Hubo un problema con la conexión.";
  }
});
