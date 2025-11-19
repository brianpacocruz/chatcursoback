
// Esto imprime la fecha antes de hacer cada peticion
export function logMiddleware(req, res, next) {
    console.log(`Peticion a ${req.path} a las ${new Date().toISOString()}`)
    next() // Esto continua con la proxima funcion o ruta
}
export function agregarDatos(req, res, next) {
    req.saludo = "Hola desde el middleware"
    next()
}
export function bloquear(req, res, next) {
    const permitido = false
    if (!permitido) {
        return res.status(403).json({error: "Acceso Denegado"})
    }
    next()
}
export function validarNombre (req, res, next) {
    const {nombre}  = req.body
    if (!nombre) {
        return res.status(403).json({error: "El nombre es obligatorio"})
    }
    next()
}