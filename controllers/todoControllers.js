const todoService = require("../services/todoServices")

const getTodos = (req, res) => {
    res.json(todoService.getAllTodos())
}

const getTodo = (req, res) => {
    const {id} = req.params;
    const todo = todoService.getTodoById(id)
    res.json(todo)
}

const createTodo = (req, res) => {
    const newTodo = req.body
    const todo = todoService.addItem(newTodo)
    res.send(todo)
}

const updateTodo = (req, res) => {
    const {id} = req.params
    const updatedData = req.body

    const todo = todoService.updateItem(id, updatedData)
    res.json(todo)
}

const deleteTodo = (req, res) => {
    const {id} = req.params
    const status = todoService.deleteItem(id);
    console.log(status)
    if(!status) res.status(404).json({message: "Something went wrong"})
    res.send("Deleted")
}


module.exports = {
    getTodos,
    getTodo,
    createTodo,
    updateTodo,
    deleteTodo
}