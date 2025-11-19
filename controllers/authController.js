import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Usuario from "../models/Usuario.js";

// REGISTRO
export const registrar = async (req, res) => {
  try {
    // Verificar si ya existe el usuario
    const { nombre, correo, password } = req.body;
    const existeUsuario = await Usuario.findOne({ correo });
    if (existeUsuario) {
      return res.status(400).json({ error: "El correo ya esta registrado" });
    }
    // Emcriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);
    const nuevoUsuario = new Usuario({
      nombre,
      correo,
      password: hashedPassword,
    });
    // Guardar en mongoDB
    await nuevoUsuario.save();
    res.json({ mensaje: "Usuario registrado correctamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

export const login = async (req, res) => {
  try {
    // Traer datos entregados
    const { correo, password } = req.body;

    // Verificar que existe el usuario
    const usuario = await Usuario.findOne({ correo });
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Comparar contraseñas
    const esValido = await bcrypt.compare(password, usuario.password);
    if (!esValido) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    // Crear token JWT
    const token = jwt.sign(
      { id: usuario._id, correo: usuario.correo },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.header({token});
    res.json({ memsaje: "Login Exitoso" });
  } catch (error) {
    res.status(500).json({ error: "Error en el login" });
  }
};

export const verPerfil = (req, res) => {
  res.json({
    mensaje: "Perfil del usuario autenticado",
    usuario: req.usuario,
  });
};
