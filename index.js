/* 
Proceso de aprendizaje
- Excribir todo
- Describir cada linea
- Crear otro archivo y reiscribir todo
*/

/* require('dotenv').config() */
import "dotenv/config";
import express from "express";
import { logMiddleware, agregarDatos, bloquear } from "./middleware/logMiddleware.js";

const app = express();
const PORT = 3000;

// Middleware para entender JSON
app.use(express.json());
// Middleware Global
app.use(logMiddleware);

// -------------
// RUTAS
// -------------
import authRoutes from "./routes/auth.js";
import usuariosRoutes from "./routes/usuarios.js";
import productosRoutes from "./routes/productos.js";
app.use("/auth", authRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/productos", productosRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.send("INICIO");
});
app.get('/saludo', agregarDatos, (req, res) => {
    res.send(req.saludo)
})
app.get('/bloqueado', bloquear, (req, res) => {
    res.send("El bloque no sirve")
})

import { mongoose } from "mongoose";
mongoose
  .connect(
    "mongodb+srv://cursoback:j2cdO1MvWsAYmram@cluster0.jkzemzn.mongodb.net/?appName=cursoBack"
  )
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error al conectar MongoDB", err));

// Correr el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo: http://localhost:${PORT}`);
});
