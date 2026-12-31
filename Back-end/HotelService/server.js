
require('dotenv').config();

const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express4');

const app = require('./src/app');

const typeDefs = require('./src/graphql/typeDefs');
const resolvers = require('./src/graphql/resolvers.js');

const { connectDB } = require('./src/config/database');

const PORT = process.env.PORT || 3002;

const startServer = async () => {
    try {
        // Ligar à base de dados
        await connectDB();

        // Criar Apollo Server
        const apolloServer = new ApolloServer({
            typeDefs,
            resolvers
        });

        await apolloServer.start();

        // Disponibilizar GraphQL no Express
        app.use(
            '/graphql',
            expressMiddleware(apolloServer)
        );

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`GraphQL: http://localhost:${PORT}/graphql`);
        });

    } catch (error) {
        console.error('Server startup error:', error.message);
        process.exit(1);
    }
};

startServer();
