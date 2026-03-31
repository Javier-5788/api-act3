// Arreglo en memoria
let usuarios = [];

// Obtener todos los usuarios
const getUsuarios = (req, res) => {
    return res.status(200).json({
        success: true,
        message: 'Usuarios obtenidos correctamente',
        data: usuarios
    });
};

// Obtener usuario por ID
const getUsuarioById = (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado',
            data: null
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Usuario encontrado',
        data: usuario
    });
};

// Crear usuario (CON VALIDACIONES)
const createUsuario = (req, res) => {
    const { nombre, apellido, edad, telefono } = req.body;

    // Validar campos obligatorios
    if (!nombre || !apellido || edad === undefined || !telefono) {
        return res.status(400).json({
            success: false,
            message: 'Todos los campos son obligatorios',
            data: null
        });
    }

    // Validar strings vacíos
    if (nombre.trim() === '' || apellido.trim() === '' || telefono.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Los campos no pueden estar vacíos',
            data: null
        });
    }

    // Validar edad numérica
    if (isNaN(edad)) {
        return res.status(400).json({
            success: false,
            message: 'La edad debe ser numérica',
            data: null
        });
    }

    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        apellido,
        edad: Number(edad),
        telefono
    };

    usuarios.push(nuevoUsuario);

    return res.status(201).json({
        success: true,
        message: 'Usuario creado correctamente',
        data: nuevoUsuario
    });
};

// Actualizar usuario
const updateUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado',
            data: null
        });
    }

    const { nombre, apellido, edad, telefono } = req.body;

    if (nombre && nombre.trim() !== '') usuario.nombre = nombre;
    if (apellido && apellido.trim() !== '') usuario.apellido = apellido;
    if (telefono && telefono.trim() !== '') usuario.telefono = telefono;
    if (edad !== undefined && !isNaN(edad)) usuario.edad = Number(edad);

    return res.status(200).json({
        success: true,
        message: 'Usuario actualizado correctamente',
        data: usuario
    });
};

// Eliminar usuario
const deleteUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado',
            data: null
        });
    }

    usuarios.splice(index, 1);

    return res.status(200).json({
        success: true,
        message: 'Usuario eliminado correctamente',
        data: null
    });
};

module.exports = {
    getUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario
};