const supabase = require("../config/supabase")

const crearPedido = async (req, res) => {
  const { usuario_id, productos } = req.body

  let total = 0
  productos.forEach(p => {
    total += p.precio * p.cantidad
  })

  const { data: pedido, error } = await supabase
    .from("pedidos")
    .insert([{ usuario_id, total }])
    .select()
    .single()

  if (error) return res.status(500).json(error)

  res.json({ mensaje: "Pedido creado", pedido })
}

module.exports = { crearPedido }