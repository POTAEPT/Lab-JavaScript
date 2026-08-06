const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema');
const resolvers = require('./resolve');

const app = express();


app.use('/graphql', graphqlHTTP({
    schema: schema,
    graphiql: true,
    rootValue: resolvers
}));

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000/graphql');
});