function authorizeRoles(...allowedRoles) {

    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: 'Utilizador não autenticado.'
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: 'Não tem permissões para realizar esta operação.'
            });
        }

        next();
    };
}

module.exports = authorizeRoles;