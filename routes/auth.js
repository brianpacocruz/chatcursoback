import express from "express";
import { registrar, login, verPerfil } from "../controllers/authController.js";
import verificarToken from "../middleware/authMiddleware.js";

const router = express.Router()

router.post('/register', registrar)
router.post('/login', login)
router.get('/perfil', verificarToken, verPerfil)

export default router