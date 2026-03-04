const supabase = require("../config/supabase");

// PEDIR PRÉSTAMO
const pedirPrestamo = async (req, res) => {
  try {
    const { libros_id, usuarios_email } = req.body;

    if (!libros_id || !usuarios_email)
      return res.status(400).json({ msg: "Faltan datos" });

    const { data: libro, error: errorLibro } = await supabase
      .from("libros")
      .select("*")
      .eq("id", libros_id)
      .single();

    if (errorLibro || !libro)
      return res.status(404).json({ msg: "Libro no encontrado" });

    if (libro.stock <= 0)
      return res.status(400).json({ msg: "No hay stock disponible" });

    const { error: errorPrestamo } = await supabase
      .from("prestamos")
      .insert([
        {
          libros_id,
          usuarios_email,
          fecha_prestamo: new Date()
        }
      ]);

    if (errorPrestamo)
      return res.status(500).json({ msg: errorPrestamo.message });

    // Descontar stock
    const { error: errorUpdate } = await supabase
      .from("libros")
      .update({ stock: libro.stock - 1 })
      .eq("id", libros_id);

    if (errorUpdate)
      return res.status(500).json({ msg: errorUpdate.message });

    res.json({ msg: "Préstamo realizado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error interno del servidor", error: error.message });
  }
};

// OBTENER PRÉSTAMOS CON NOMBRE DEL LIBRO
const getPrestamos = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("prestamos")
      .select(`
        id,
        fecha_prestamo,
        usuarios_email,
        libros (
          titulo,
          autor
        )
      `);

    if (error) {
      console.error(error);
      return res.status(500).json({ msg: "Error al traer préstamos", error: error.message });
    }

    res.json(Array.isArray(data) ? data : []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error interno", error: err.message });
  }
};

module.exports = {
  pedirPrestamo,
  getPrestamos
};