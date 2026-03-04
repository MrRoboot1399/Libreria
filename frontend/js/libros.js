const API_BASE = 'http://localhost:3000';

// Cargar libros al iniciar
async function obtenerLibros() {
  const res = await fetch(`${API_BASE}/libros`);
  const libros = await res.json();
  const tbody = document.getElementById('listaLibros');
  const prestamosTbody = document.getElementById('listaPrestamos');

  tbody.innerHTML = '';
  prestamosTbody.innerHTML = '';

  libros.forEach(libro => {
    const agotado = libro.stock <= 0;

    const fila = `
      <tr>
        <td>${libro.titulo}</td>
        <td>${libro.autor}</td>
        <td>${libro.stock}</td>
        <td>
          <button onclick="realizarPrestamo(${libro.id})" ${agotado?'disabled':''}>
            ${agotado?'Agotado':'Pedir Prestado'}
          </button>
        </td>
      </tr>
    `;
    tbody.innerHTML += fila;
    prestamosTbody.innerHTML += fila; // misma info en la tabla de préstamos
  });
}

// Guardar libro nuevo
document.getElementById('libroForm').addEventListener('submit', async e => {
  e.preventDefault();
  const nuevo = {
    titulo: document.getElementById('titulo').value,
    autor: document.getElementById('autor').value,
    precio: parseFloat(document.getElementById('precio').value),
    stock: parseInt(document.getElementById('stock').value)
  };

  const res = await fetch(`${API_BASE}/libros`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(nuevo)
  });

  if(res.ok){
    alert("✅ Libro agregado");
    document.getElementById('libroForm').reset();
    obtenerLibros();
  } else {
    alert("❌ Error al agregar libro");
  }
});

obtenerLibros();