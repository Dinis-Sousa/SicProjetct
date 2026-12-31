
const express = require('express');
const HotelController = require('../controllers/hotelController');

const router = express.Router();

router.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'Hotel Service'
    });
});

router.get('/', HotelController.getAllHotels);
router.get('/:id', HotelController.getHotelById);
router.post('/', HotelController.createHotel);
router.put('/:id', HotelController.updateHotel);
router.delete('/:id', HotelController.deleteHotel);

module.exports = router;
