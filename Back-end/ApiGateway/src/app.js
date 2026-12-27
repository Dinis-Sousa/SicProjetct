const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const gatewayRoutes = require('./routes/gatewayRoutes.js');
const errorHandler = require('./middlewares/error.middlewares.js');

const app = express();

// Segurança HTTP
app.use(helmet());

// Configuração CORS
app.use(cors());

// Rota de verificação do estado do Gateway
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'API Gateway'
    });
});

// Rotas dos microserviços
app.use('/api', gatewayRoutes);

// Tratamento de erros
app.use(errorHandler);

module.exports = app;