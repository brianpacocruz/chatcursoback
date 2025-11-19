
// -------------------
// CONTROLADORES: Contiene la logica de cada ruta
// -------------------

import Usuario from "../models/Usuario.js";

const usuarios = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Bruno' },
  { id: 3, nombre: 'Paco' },
];

export const obtenerUsuarios = async (req, res) => {
  // Buscar los usuarios
  try {
    const usuarios = await Usuario.find()
    res.json(usuarios);
  } catch (error) {
    // Si no lo encuentra 
    res.status(500).json({ error: 'Error al obtener usuarios'})
  }
};

export const crearUsuario = async (req, res) => {
  try {
    const nuevoUsuario = new Usuario(req.body)
    await nuevoUsuario.save()
    // Siempre se devuelve un json con un valor para consumirlo y mostrarlo en pantalla en el front
    res.json({ mensaje: 'Usuario creado correctamente', datos: nuevoUsuario})
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario'})
  }
}

export const buscarUsuario = (req, res) => {
  const id = req.params.id
  // Buscar user
  const user = usuarios.find(p => p.id === id)
  // Si el user no existe
  if (!user) {
    // mandar un statuscode 404 
    return res.status(404).json({ mensaje: 'Usuario no encontrado'})
  }
  res.json({mensaje: `Usuario ${id}`})
}

export const editarUsuario = (req, res) => {
  // Seleccionamos el id y los datos ofrecidos
  const id = req.params.id
  const nuevosDatos = req.body
  // Respuesta
  res.json({mensaje: `Usuario ${id} actualizado`, nuevosDatos})
}

export const eliminarUsuario = (req, res) => {
  const id = req.params.id
  res.json({mensaje: `Usuario ${id} eliminado`})
}
