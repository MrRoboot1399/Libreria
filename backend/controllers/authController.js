const supabase = require("../config/supabase");

// ===============================
// REGISTRO
// ===============================
const registrar = async (req, res) => {
    try {
        const { email, password, nombre } = req.body;

        if (!email || !password) {
            return res.status(400).json({ msg: "Faltan datos" });
        }

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { nombre }
            }
        });

        if (error) {
            return res.status(400).json({ msg: error.message });
        }

        return res.status(200).json({
            msg: "Registro exitoso",
            user: data.user
        });

    } catch (error) {
        console.error("Error en registro:", error);
        return res.status(500).json({ msg: "Error en el servidor" });
    }
};

// ===============================
// LOGIN
// ===============================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ msg: "Faltan datos" });
        }

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            return res.status(401).json({ msg: "Credenciales inválidas" });
        }

        return res.status(200).json({
            msg: "Bienvenido",
            user: data.user,
            session: data.session
        });

    } catch (error) {
        console.error("Error en login:", error);
        return res.status(500).json({ msg: "Error en el servidor" });
    }
};

module.exports = {
    registrar,
    login
};