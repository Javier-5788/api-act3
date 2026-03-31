const TOKEN_VALIDO = process.env.TOKEN;

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: 'Token requerido',
            data: null
        });
    }

    const partes = authHeader.split(' ');

    if (partes.length !== 2 || partes[0] !== 'Bearer') {
        return res.status(401).json({
            success: false,
            message: 'Formato de token inválido',
            data: null
        });
    }

    const token = partes[1];

    if (token !== TOKEN_VALIDO) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido',
            data: null
        });
    }

    next();
};

module.exports = authMiddleware;