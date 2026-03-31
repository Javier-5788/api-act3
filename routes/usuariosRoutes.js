const express = require('express');
const router = express.Router();

// Middleware
const authMiddleware = require('../middlewares/authMiddleware');

// Controlador
const {
    getUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario
} = require('../controllers/usuariosController');

// Rutas protegidas
router.get('/', authMiddleware, getUsuarios);
router.get('/:id', authMiddleware, getUsuarioById);
router.post('/', authMiddleware, createUsuario);
router.put('/:id', authMiddleware, updateUsuario);
router.delete('/:id', authMiddleware, deleteUsuario);

module.exports = router;