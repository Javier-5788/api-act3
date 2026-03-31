const createUsuario = (req, res) => {
    const { nombre, apellido, edad, telefono } = req.body;

    // 🔹 Validar campos obligatorios
    if (!nombre || !apellido || edad === undefined || !telefono) {
        return res.status(400).json({
            success: false,
            message: 'Todos los campos son obligatorios'
        });
    }

    // 🔹 Validar strings vacíos
    if (nombre.trim() === '' || apellido.trim() === '' || telefono.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Los campos no pueden estar vacíos'
        });
    }

    // 🔹 Validar tipo de edad
    if (isNaN(edad)) {
        return res.status(400).json({
            success: false,
            message: 'La edad debe ser un número'
        });
    }

    // 🔹 Convertir edad a número
    const edadNumerica = Number(edad);

    // 🔹 Crear usuario
    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        apellido,
        edad: edadNumerica,
        telefono
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
        success: true,
        message: 'Usuario creado correctamente',
        data: nuevoUsuario
    });
};


//reto3
const login = (req, res) => {
    const { user, password } = req.body;

    // 🔹 Validar campos obligatorios
    if (!user || !password) {
        return res.status(400).json({
            success: false,
            message: 'Usuario y contraseña son obligatorios'
        });
    }

    // 🔹 Validar strings vacíos
    if (user.trim() === '' || password.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Los campos no pueden estar vacíos'
        });
    }

    // 🔹 Credenciales simuladas (mejor organizadas)
    const USER = 'admin';
    const PASS = '1234';

    // 🔹 Validación de acceso
    if (user === USER && password === PASS) {
        return res.status(200).json({
            success: true,
            message: 'Acceso permitido'
        });
    }

    // 🔹 Respuesta de error
    return res.status(401).json({
        success: false,
        message: 'Acceso no permitido'
    });
};

//reto 4
const generarToken = () => {
    return Math.random().toString(36).substring(2);
};

const login = (req, res) => {
    const { user, password } = req.body;

    // 🔹 Validar campos
    if (!user || !password) {
        return res.status(400).json({
            success: false,
            message: 'Usuario y contraseña son obligatorios'
        });
    }

    if (user.trim() === '' || password.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Los campos no pueden estar vacíos'
        });
    }

    const USER = 'admin';
    const PASS = '1234';

    if (user === USER && password === PASS) {
        const token = generarToken();

        return res.status(200).json({
            success: true,
            message: 'Login exitoso',
            token: token
        });
    }

    return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
    });
};
//reto5
const TOKEN_VALIDO = 'abc123token'; // luego lo mejoramos

app.get('/perfil', (req, res) => {
    const authHeader = req.headers['authorization'];

    // 🔹 Verificar que el header exista
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: 'Token requerido'
        });
    }

    // 🔹 Verificar formato Bearer
    const partes = authHeader.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            success: false,
            message: 'Formato de token inválido'
        });
    }

    const token = partes[1];

    // 🔹 Validar token
    if (token !== TOKEN_VALIDO) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido'
        });
    }

    // 🔹 Acceso permitido
    res.status(200).json({
        success: true,
        message: 'Acceso autorizado al perfil'
    });
});

//reto6
const TOKEN_VALIDO = 'abc123token';

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    // 🔹 Validar existencia del token
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: 'Token requerido'
        });
    }

    // 🔹 Validar formato Bearer
    const partes = authHeader.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            success: false,
            message: 'Formato de token inválido'
        });
    }

    const token = partes[1];

    // 🔹 Validar token
    if (token !== TOKEN_VALIDO) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido'
        });
    }

    next();
};

module.exports = authMiddleware;

const authMiddleware = require('./middlewares/authMiddleware');

app.get('/perfil', authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: 'Acceso permitido al perfil'
    });
});

//reto7
{
  success: true/false,
  message: '',
  data: null o {}
}

🧩 IMPLEMENTACIÓN CORRECTA
🔹 Ejemplo: GET usuarios
res.status(200).json({
    success: true,
    message: 'Usuarios obtenidos correctamente',
    data: usuarios
});
🔹 Ejemplo: POST usuario
res.status(201).json({
    success: true,
    message: 'Usuario creado correctamente',
    data: nuevoUsuario
});
🔹 Ejemplo: ERROR
return res.status(400).json({
    success: false,
    message: 'Datos inválidos',
    data: null
});
🔹 Ejemplo: NO AUTORIZADO
return res.status(401).json({
    success: false,
    message: 'No autorizado',
    data: null
});
//ret08
//.ENV//
PORT=3000
TOKEN=abc123token
USER=admin
PASS=1234
SECRET_KEY=mi_clave_secreta

//require('dotenv').config();

require('dotenv').config();

const PORT = process.env.PORT || 3000;
const TOKEN_VALIDO = process.env.TOKEN;
const USER = process.env.USER;
const PASS = process.env.PASS;

if (user === USER && password === PASS)

if (token !== TOKEN_VALIDO)

module.exports = {
    PORT: process.env.PORT || 3000,
    TOKEN: process.env.TOKEN,
    USER: process.env.USER,
    PASS: process.env.PASS
};

//RETO9
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor en puerto ${PORT}`);
});