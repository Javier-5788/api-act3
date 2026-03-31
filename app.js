require('dotenv').config();

// Importar express
const express = require('express');

// Crear servidor
const app = express();

// Puerto dinámico
const PORT = process.env.PORT || 3000;

// Middleware JSON
app.use(express.json());

// Middleware de logs
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Importar rutas
const usuariosRoutes = require('./routes/usuariosRoutes');

// LOGIN
app.post('/login', (req, res) => {
    const { user, password } = req.body;

    if (!user || !password) {
        return res.status(400).json({
            success: false,
            message: 'Usuario y contraseña son obligatorios',
            data: null
        });
    }

    if (user.trim() === '' || password.trim() === '') {
        return res.status(400).json({
            success: false,
            message: 'Campos vacíos no permitidos',
            data: null
        });
    }

    const USER = process.env.USER;
    const PASS = process.env.PASS;

    if (user === USER && password === PASS) {
        return res.status(200).json({
            success: true,
            message: 'Login exitoso',
            token: process.env.TOKEN
        });
    }

    return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas',
        data: null
    });
});

// Usar rutas protegidas
app.use('/usuarios', usuariosRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Servidor funcionando',
        data: null
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        data: null
    });
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor en puerto ${PORT}`);
});