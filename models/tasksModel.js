import nodemailer from "nodemailer";

const tasks = [
    {id: 1, name: "Tarea 1",completed: false},
    {id: 2, name: "Tarea 2",completed: false},
];

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "yahirbeascochea5@gmail.com",
        pass: "abcdefghijklmnop"
    }
});

export const getAllTasks = () => {
    return tasks;
};

export const getTaskById = (id) => tasks.find((t) => t.id === Number(id));

export const createdTask = (name) => {
    const id = tasks.length + 1;
    const newTask = {id, name, completed: false};
    tasks.push(newTask);
    return newTask;
};

export const updateTask = (id, name) => {
    const task = tasks.find((t) => t.id === Number(id));
    if (!task) throw new Error("Tarea no encontrada");
    task.name = name;
    return task;
};

export const deleteTask = (id) => {
    const index = tasks.findIndex((t) => t.id === Number(id));
    if (index === -1) throw new Error("Tarea no encontrada");
    tasks.splice(index, 1);
    return "Tarea eliminada correctamente";
};


export const completeTask = async (id) => {
    const task = tasks.find((t) => t.id === Number(id));
    if (!task) throw new Error("Tarea no encontrada");

    task.completed = true;

    // Configurar el correo a enviar
    const mailOptions = {
        from: "yahirbeascochea5@gmail.com",
        to: "yahirbeascochea5@gmail.com", 
        subject: "Tarea completada ",
        text: `La tarea "${task.name}" ha sido marcada como completada.`,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("Correo enviado correctamente ");
    } catch (error) {
        console.error("Error al enviar el correo:", error);
    }

    return task;
};