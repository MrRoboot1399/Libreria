const API_BASE = "http://localhost:3000";

const saludo = document.getElementById("saludo");
const listaLibros = document.getElementById("listaLibros");
const listaPrestamos = document.getElementById("listaPrestamos");
const formLibro = document.getElementById("formLibro");

const nombre = localStorage.getItem("usuario_nombre");
const email = localStorage.getItem("usuario_email");

if (!email) {
  window.location.href = "login.html";
}

saludo.textContent = `Bienvenido ${nombre || "Usuario"} 👋`;

/* ================= CERRAR SESIÓN ================= */

function cerrarSesion() {
  localStorage.clear();
  window.location.href = "login.html";
}

/* ================= TABS ================= */

function mostrarSeccion(seccion) {
  document.getElementById("seccion-libros").style.display =
    seccion === "libros" ? "block" : "none";

  document.getElementById("seccion-prestamos").style.display =
    seccion === "prestamos" ? "block" : "none";
}

/* ================= LIBROS ================= */

async function cargarLibros() {
  const res = await fetch(`${API_BASE}/libros`);
  const data = await res.json();

  listaLibros.innerHTML = "";

  data.forEach(libro => {
    listaLibros.innerHTML += `
      <div class="card">
        <h4>${libro.titulo}</h4>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Precio:</strong> $${libro.precio}</p>
        <p><strong>Stock:</strong> ${libro.stock}</p>
        <button onclick="pedirPrestamo(${libro.id})"
          ${libro.stock <= 0 ? "disabled" : ""}>
          ${libro.stock <= 0 ? "Sin stock" : "Pedir préstamo"}
        </button>
      </div>
    `;
  });
}

formLibro.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;
  const precio = document.getElementById("precio").value;
  const stock = document.getElementById("stock").value;

  await fetch(`${API_BASE}/libros`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, autor, precio, stock })
  });

  formLibro.reset();
  cargarLibros();
});

/* ================= PRESTAMOS ================= */

async function cargarPrestamos() {
  try {
    const res = await fetch(`${API_BASE}/prestamos`);
    const data = await res.json();

    if (!Array.isArray(data)) {
      console.error("Backend devolvió datos incorrectos:", data);
      listaPrestamos.innerHTML = "<p style='color:red'>Error al cargar los préstamos.</p>";
      return;
    }

    listaPrestamos.innerHTML = "";

    data.forEach(prestamo => {
      listaPrestamos.innerHTML += `
        <div class="card">
          <h4>${prestamo.libros?.titulo || "Libro desconocido"}</h4>
          <p><strong>Autor:</strong> ${prestamo.libros?.autor || "-"}</p>
          <p><strong>Usuario:</strong> ${prestamo.usuarios_email}</p>
          <p><strong>Fecha:</strong> 
          ${new Date(prestamo.fecha_prestamo).toLocaleString()}</p>
        </div>
      `;
    });

  } catch (error) {
    console.error("Error al cargar préstamos:", error);
    listaPrestamos.innerHTML = "<p style='color:red'>Error al conectar con el servidor.</p>";
  }
}

async function pedirPrestamo(libroId) {
  await fetch(`${API_BASE}/prestamos/pedir`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      libros_id: libroId,
      usuarios_email: email
    })
  });

  cargarPrestamos();
  cargarLibros();
}

/* ================= INIT ================= */

cargarLibros();
cargarPrestamos();