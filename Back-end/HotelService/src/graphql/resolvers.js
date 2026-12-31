
const hotelController = require('../controllers/hotelController');
const { GraphQLError } = require('graphql');

const resolvers = {

    Query: {

        // Obter todos os hotéis
        getAllHotels: async () => {
            return await hotelController.getAllHotels();
        },

        // Obter hotel por ID
        getHotelById: async (_, { id }) => {
            const hotel = await hotelController.getHotelById(id);

            if (!hotel) {
                throw new GraphQLError('Hotel not found', {
                    extensions: { code: 'NOT_FOUND' }
                });
            }

            return hotel;
        }
    },

    Mutation: {

        // Adicionar hotel
        createHotel: async (_, { input }) => {
            if (input.stars < 1 || input.stars > 5) {
                throw new GraphQLError(
                    'Stars must be between 1 and 5'
                );
            }

            if (input.pricePerNight < 0 || input.rooms < 0) {
                throw new GraphQLError(
                    'Price and rooms cannot be negative'
                );
            }

            return await hotelController.createHotel(input);
        },

        // Atualizar hotel
        updateHotel: async (_, { id, input }) => {
            if (input.stars !== undefined &&
                (input.stars < 1 || input.stars > 5)) {
                throw new GraphQLError(
                    'Stars must be between 1 and 5'
                );
            }

            if (
                (input.pricePerNight !== undefined &&
                    input.pricePerNight < 0) ||
                (input.rooms !== undefined && input.rooms < 0)
            ) {
                throw new GraphQLError(
                    'Price and rooms cannot be negative'
                );
            }

            const hotel = await hotelController.updateHotel(
                id,
                input
            );

            if (!hotel) {
                throw new GraphQLError('Hotel not found', {
                    extensions: { code: 'NOT_FOUND' }
                });
            }

            return hotel;
        },

        // Remover hotel
        deleteHotel: async (_, { id }) => {
            const deleted = await hotelController.deleteHotel(id);

            if (!deleted) {
                throw new GraphQLError('Hotel not found', {
                    extensions: { code: 'NOT_FOUND' }
                });
            }

            return true;
        }
    }
};

module.exports = resolvers;
