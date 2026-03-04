const supabase = require("../config/supabase");

// ===============================
// OBTENER TODOS
// ===============================
const getLibros = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("libros")
      .select("*");

    if (error) {
      console.log("Error Supabase:", error);
      return res.status(400).json({ msg: error.message });
    }

    res.json(data);
  } catch (err) {
    console.log("Error servidor:", err);
    res.status(500).json({ msg: "Error interno" });
  }
};

// ===============================
// OBTENER POR ID
// ===============================
const getLibroById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from("libros")
      .select("*")
      .eq("id", id)
      .single();

    if (error) return res.status(400).json({ msg: error.message });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Error interno" });
  }
};

// ===============================
// CREAR
// ===============================
const createLibro = async (req, res) => {
  try {
    const { titulo, autor, precio, stock } = req.body;

    const { data, error } = await supabase
      .from("libros")
      .insert([{ titulo, autor, precio, stock }])
      .select();

    if (error) return res.status(400).json({ msg: error.message });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Error interno" });
  }
};

// ===============================
// ACTUALIZAR
// ===============================
const updateLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor, precio, stock } = req.body;

    const { data, error } = await supabase
      .from("libros")
      .update({ titulo, autor, precio, stock })
      .eq("id", id)
      .select();

    if (error) return res.status(400).json({ msg: error.message });

    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: "Error interno" });
  }
};

// ===============================
// ELIMINAR
// ===============================
const deleteLibro = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("libros")
      .delete()
      .eq("id", id);

    if (error) return res.status(400).json({ msg: error.message });

    res.json({ msg: "Libro eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ msg: "Error interno" });
  }
};

module.exports = {
  getLibros,
  getLibroById,
  createLibro,
  updateLibro,
  deleteLibro
};