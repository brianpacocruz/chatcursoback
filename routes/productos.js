import express from "express";
const router = express.Router()
import { obtenerProducto, obtenerProductos, crearProducto, actualizarProducto, eliminarProducto } from "../controllers/productosController.js";
import { logMiddleware } from "../middleware/logMiddleware.js";

router.get('/', logMiddleware, obtenerProductos)
router.get('/:id', obtenerProducto)
router.post('/', crearProducto)
router.put('/:id', actualizarProducto)
router.delete('/:id', eliminarProducto)


export default router