const { createProxyMiddleware } = require('http-proxy-middleware');

function createServiceProxy(target, prefix) {

    return createProxyMiddleware({
        target,

        changeOrigin: true,

        pathRewrite: (path) => {
            return `${prefix}${path}`;
        },

        on: {
            error: (err, req, res) => {

                console.error('Erro na comunicação com o microserviço:', err.message);

                if (!res.headersSent) {
                    res.status(503).json({
                        message: 'Serviço temporariamente indisponível.'
                    });
                }
            }
        }
    });
}

module.exports = {
    createServiceProxy
};