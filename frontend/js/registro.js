// URL base del backend
const API_BASE = "http://localhost:3000";

const form = document.getElementById("registroForm");
const msgDiv = document.getElementById("regMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  msgDiv.innerHTML = "";
  
  const nombre = document.getElementById("regNombre").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  // 🔎 Validación básica
  if (!nombre || !email || !password) {
    msgDiv.innerHTML = "<span style='color:red'>Todos los campos son obligatorios</span>";
    return;
  }

  if (password.length < 6) {
    msgDiv.innerHTML = "<span style='color:red'>La contraseña debe tener al menos 6 caracteres</span>";
    return;
  }

  msgDiv.innerHTML = "<span style='color:blue'>Registrando usuario...</span>";

  try {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nombre, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      msgDiv.innerHTML = `<span style="color:green; font-weight:bold;">
        ✔️ ${data.msg || "Usuario registrado correctamente"}
      </span>`;

      // Redirige al login después de 2 segundos
      setTimeout(() => {
        window.location.href = "index.html";
      }, 2000);

    } else {
      msgDiv.innerHTML = `<span style="color:red; font-weight:bold;">
        ❌ ${data.msg || data.message || "Error en el registro"}
      </span>`;
    }

  } catch (error) {
    console.error("Error de conexión:", error);
    msgDiv.innerHTML = `
      <span style="color:red; font-weight:bold;">
        ❌ No se pudo conectar con el servidor
      </span>
    `;
  }
});