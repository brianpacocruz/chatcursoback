/* 
Proceso de aprendizaje
- Excribir todo
- Describir cada linea
- Crear otro archivo y reiscribir todo
*/

// IMPORTAR Express y renombrar
const express = require('express')
const app = express()
// Habilitar JSON para las APIs
app.use(express.json())

// PUERTO
const PORT = 3000

// -------- RUTAS -------------
// Ruta principal
app.get('/', (req, res) => {
  res.send("HOLAAA")
})
// Ruta saludo
app.get('/saludo', (req, res) => {
  res.semd("SALUDOOO")
})
// Ruta usuarios JSON
app.get('/usuarios', (req, res) => {
  const users = [
    {id: 1, nombre: "Camila"},
    {id: 2, nombre: "Brenda"},
    {id: 3, nombre: "Sabri"}
  ]
  res.json(users)
})
// Ruta POST, publicar usuario
app.post('/usuarios', (req, res) => {
  const datosUsuario = req.body
  // Siempre devolver un json
  res.json({
    mensaje: "Usuario Guardado",
    datos: datosUsuario
  })
})

// INICIAR SERVER
app.listen(PORT, () => {
  console.log(`Servidor corriendo: http://localhost:${PORT}`)
})