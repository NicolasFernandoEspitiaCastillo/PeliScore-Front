const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

if(loginForm){
    loginForm.addEventListener("submit", async (e)=>{
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        const errorEl = document.getElementById("loginError");
        try{
            const data = await apiRequest("auth/login", "POST", {email, password});
            localStorage.setItem("token", data.token);
            window.location.href = "movies.html";
        } catch(err){
            errorEl.textContent = err.message;
        }
    });
}

if(registerForm){
    registerForm.addEventListener("submit", async (e)=>{
        e.preventDefault();
        const username = document.getElementById("registerUsername").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const errorEl = document.getElementById("registerError");
        try{
            await apiRequest("auth/register", "POST", {username, email, password});
            alert("Registro exitoso! Ahora inicia sesión.");
            registerForm.reset();
        } catch(err){
            errorEl.textContent = err.message;
        }
    });
}
