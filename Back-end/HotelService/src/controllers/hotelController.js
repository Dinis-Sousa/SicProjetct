
const hotelService = require('../services/hotelService');

class HotelController {

    async getAllHotels() {
        return await hotelService.getAllHotels();
    }

    async getHotelById(id) {
        return await hotelService.getHotelById(id);
    }

    async createHotel(req, res) {
        const hotelData = req.body;
        console.log('Creating hotel with data:', hotelData);
         const result = await hotelService.createHotel(hotelData);
         res.status(201).json(result);
    }

    async updateHotel(id, hotelData) {
        return await hotelService.updateHotel(id, hotelData);
    }

    async deleteHotel(id) {
        return await hotelService.deleteHotel(id);
    }
}

module.exports = new HotelController();
