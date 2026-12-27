const express = require('express');

const router = express.Router();

const controller = require('../controllers/GatewayControllers.js');

const authenticateToken = require('../middlewares/auth.middlewares.js');

const authorizeRoles = require('../middlewares/authorizationMiddleware.js');


// ========================================
// ROTAS PÚBLICAS
// ========================================

// Registo de utilizadores
router.use('/auth', controller.authProxy);


// ========================================
// ROTAS PROTEGIDAS
// ========================================

// Gestão de utilizadores
router.use(
    '/users',
    authenticateToken,
    controller.userProxy
);


// Gestão de hotéis
router.use(
    '/hotels',
    authenticateToken,
    controller.hotelProxy
);


// Gestão da disponibilidade
router.use(
    '/availability',
    authenticateToken,
    controller.availabilityProxy
);


// Gestão de reservas
router.use(
    '/bookings',
    authenticateToken,
    controller.bookingProxy
);


// Gestão de pagamentos
router.use(
    '/payments',
    authenticateToken,
    controller.paymentProxy
);


// Gestão de notificações
router.use(
    '/notifications',
    authenticateToken,
    authorizeRoles('admin'),
    controller.notificationProxy
);


module.exports = router;