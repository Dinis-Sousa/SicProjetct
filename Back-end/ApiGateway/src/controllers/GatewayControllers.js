const services = require('../config/servicesConfig.js');
const { createServiceProxy } = require('../services/gatewayServices.js');

const userProxy = createServiceProxy(
    services.user,
    '/users'
);

const authProxy = createServiceProxy(
    services.user,
    '/auth'
);

const hotelProxy = createServiceProxy(
    services.hotel,
    '/hotels'
);

const availabilityProxy = createServiceProxy(
    services.availability,
    '/availability'
);

const bookingProxy = createServiceProxy(
    services.booking,
    '/bookings'
);

const paymentProxy = createServiceProxy(
    services.payment,
    '/payments'
);

const notificationProxy = createServiceProxy(
    services.notification,
    '/notifications'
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