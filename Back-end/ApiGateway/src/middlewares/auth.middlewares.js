const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Token de autenticação não fornecido.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256'],
                issuer: process.env.JWT_ISSUER,
                audience: process.env.JWT_AUDIENCE
            }
        );

        // Remover possíveis identificadores enviados pelo cliente.
        delete req.headers['x-user-id'];
        delete req.headers['x-user-role'];

        // Guardar a identidade validada.
        req.user = decoded;

        // Encaminhar a identidade validada para o microserviço.
        req.headers['x-user-id'] = String(decoded.sub);
        req.headers['x-user-role'] = String(decoded.role || 'user');

        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Token inválido ou expirado.'
        });
    }
}

module.exports = authenticateToken;