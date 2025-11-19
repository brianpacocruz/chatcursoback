import mongoose from "mongoose";

// ESQUEMA
const productoSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    precio: {type: Number, required: true},
    stock: {type: Number, required: true}
})

// MODELO
const Producto = mongoose.model('Producto', productoSchema)

export default Producto