require('dotenv').config();

module.exports = {
    user: process.env.USER_SERVICE_URL,
    hotel: process.env.HOTEL_SERVICE_URL,
    availability: process.env.AVAILABILITY_SERVICE_URL,
    booking: process.env.BOOKING_SERVICE_URL,
    payment: process.env.PAYMENT_SERVICE_URL,
    notification: process.env.NOTIFICATION_SERVICE_URL
};