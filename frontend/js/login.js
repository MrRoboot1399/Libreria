const API_BASE = "http://localhost:3000";

const form = document.getElementById("loginForm");
const msgDiv = document.getElementById("loginMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  msgDiv.innerHTML = "";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    msgDiv.innerHTML = "<span style='color:red'>Todos los campos son obligatorios</span>";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      msgDiv.innerHTML = `<span style='color:red'>${data.msg || "Credenciales inválidas"}</span>`;
      return;
    }

    // ✅ GUARDAR SESIÓN
    localStorage.setItem("usuario_email", email);
    localStorage.setItem("usuario_nombre", "Usuario");

    msgDiv.innerHTML = "<span style='color:green'>Login exitoso...</span>";

    // ✅ REDIRIGIR
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 800);

  } catch (error) {
    msgDiv.innerHTML = "<span style='color:red'>No se pudo conectar con el servidor</span>";
  }
});