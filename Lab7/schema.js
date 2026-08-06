const {buildSchema} = require('graphql');

const schema = buildSchema(`
    
    type User{
        id: ID!
        name: String!
    }

    type Query{
        getUser(id: ID!): User
        getUsers: [User]
    }

    `)

module.exports = schema;