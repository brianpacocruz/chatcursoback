// IMPORTAR MONGOOSE
import mongoose from "mongoose";

// CREAR ESQUEMA DE USUARIO
const usuarioSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    correo: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})

// CREAR MODELO
const Usuario = mongoose.model('Usuario', usuarioSchema)

// EXPORTAR MODELO
export default  Usuario