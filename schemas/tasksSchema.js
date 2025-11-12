import { gql } from "apollo-server";

export const typeDefs = gql`
    """ Definicion del esquema para tareas """
    type Task {
        id: ID!
        name: String!
        completed: Boolean!
    }

    type Query {
        getAllTasks: [Task]
        getTaskById(id: ID!): Task
    }

    type Mutation {
        createdTask(name: String!): Task
        updateTask(id: ID!, name: String!): Task
        deleteTask(id: ID!): String
        completeTask(id: ID!): Task
    }
`;
