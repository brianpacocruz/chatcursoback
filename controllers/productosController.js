
import Producto from "../models/Producto.js";

const productos = [
    {id: 1, name: "Licuadora", price: 50},
    {id: 2, name: "Tostadora", price: 80},
    {id: 3, name: "Computadora", price: 400}
]

export const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({error: "Error al obtener Productos"})
    }
}
export const obtenerProducto = (req, res) => {
    const id = parseInt(req.params.id)
    const producto = productos.find(p => p.id === id)
    // Si el producto no existe
    if (!producto) {
        // mandar un statuscode 404 
        return res.status(404).json({ mensaje: 'Producto no encontrado'})
    }
}

export const crearProducto = async (req, res) => {
    try {
        const nuevoProducto = new Producto(req.body)
        await nuevoProducto.save()
        res.json({mensaje: "Producto creado correctamente", datos: nuevoProducto})
    } catch (error) {
        res.status(500).json({error: "No se pudo crear el producto"})
    }
}

export const actualizarProducto = (req,res) => {
    const id = req.params.id
    const nuevosDatos = req.body
    res.json({mensaje: `Producto ${id} actualizado`, nuevosDatos})
}

export const eliminarProducto = (req, res) => {
    const id = req.params.id
    res.json({mensaje: `Producto ${id} eliminado`})
}


// CREAR APIS
// Estudiar typescript
// Estudiar programacion orientada a objetos