
// ------------------
// ARCHIVO DE RUTAS: Las rutas definen las direcciones y los controladores / funciones alojadas en usuariosController.js
// ------------------

import express from "express";
import { obtenerUsuarios, crearUsuario, buscarUsuario, eliminarUsuario, editarUsuario } from "../controllers/usuariosController.js";
import verificarToken from "../middleware/authMiddleware.js";
import { validarNombre } from "../middleware/logMiddleware.js";

const router = express.Router()

router.get('/', verificarToken, obtenerUsuarios);

router.get('/:id', buscarUsuario)

router.post('/', validarNombre, crearUsuario);

router.put('/:id', editarUsuario)

router.delete('/:id', eliminarUsuario)

export default router
