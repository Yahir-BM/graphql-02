import * as taskModel from "../models/tasksModel.js";

export const resolvers = {
    Query: {
        getAllTasks: () => taskModel.getAllTasks(),
        getTaskById: (_, {id}) => taskModel.getTaskById(id),
    },
    Mutation: {
        createdTask: (_, {name}) => taskModel.createdTask(name),
        updateTask: (_, {id,name}) => taskModel.updateTask(id, name),
        deleteTask: (_, {id}) => taskModel.deleteTask(id),
        completeTask: async (_, {id}) => await taskModel.completeTask(id),
    }
};