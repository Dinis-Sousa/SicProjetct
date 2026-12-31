
const { gql } = require('graphql-tag');

const typeDefs = gql`
    type Hotel {
        id: ID!
        name: String!
        description: String!
        address: String!
        city: String!
        country: String!
        stars: Int!
        created_at: String
        updated_at: String
    }

    input HotelInput {
        name: String!
        description: String!
        address: String!
        city: String!
        country: String!
        stars: Int!
    }

    input HotelUpdateInput {
        name: String
        description: String
        address: String
        city: String
        country: String
        stars: Int
    }

    type Query {
        getAllHotels: [Hotel!]!
        getHotelById(id: ID!): Hotel
    }

    type Mutation {
        createHotel(input: HotelInput!): Hotel!
        updateHotel(id: ID!, input: HotelUpdateInput!): Hotel
        deleteHotel(id: ID!): Boolean!
    }
`;

module.exports = typeDefs;
