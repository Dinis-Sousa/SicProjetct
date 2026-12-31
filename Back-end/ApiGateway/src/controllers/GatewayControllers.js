const services = require('../config/servicesConfig.js');
const { createServiceProxy } = require('../services/gatewayServices.js');

const userProxy = createServiceProxy(
    services.user,
    'api/users'
);

const authProxy = createServiceProxy(
    services.user,
    '/api/auth'
);

const hotelProxy = createServiceProxy(
    services.hotel,
    'api/hotels'
);

const availabilityProxy = createServiceProxy(
    services.availability,
    'api/availability'
);

const bookingProxy = createServiceProxy(
    services.booking,
    'api/bookings'
);

const paymentProxy = createServiceProxy(
    services.payment,
    'api/payments'
);

const notificationProxy = createServiceProxy(
    services.notification,
    'api/notifications'
);

module.exports = {
    userProxy,
    authProxy,
    hotelProxy,
    availabilityProxy,
    bookingProxy,
    paymentProxy,
    notificationProxy
};