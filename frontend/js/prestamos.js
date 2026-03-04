async function realizarPrestamo(libroId) {
  const email = localStorage.getItem('usuario');
  if(!email){
    alert("⚠️ Ingresa tu correo primero.");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/prestamos/pedir`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ libro_id: libroId, usuario_email: email })
    });

    const data = await res.json();

    if(res.ok){
      alert("🎉 "+data.msg);
      obtenerLibros(); // recargar inventario y tabla de préstamos
    } else {
      alert("❌ "+data.msg);
    }
  } catch(err){
    alert("❌ Error al conectar con el servidor");
  }
}