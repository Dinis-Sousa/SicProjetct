
const Hotel = require('../models/Hotel');

class HotelService {

    async getAllHotels() {
        return await Hotel.findAll();
    }

    async getHotelById(id) {
        return await Hotel.findById(id);
    }

    async createHotel(hotelData) {
         await Hotel.create(hotelData);
         return { message: 'Hotel criado com sucesso!'};
    }

    async updateHotel(id, hotelData) {
        const existingHotel = await Hotel.findById(id);

        if (!existingHotel) {
            return null;
        }

        return await Hotel.update(id, hotelData);
    }

    async deleteHotel(id) {
        return await Hotel.delete(id);
    }
}

module.exports = new HotelService();
