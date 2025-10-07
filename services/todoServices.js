let todos = require("../data/todos");

const getAllTodos = () => todos;

const getTodoById = (id) => todos.find((item) => item.id == id);

const addItem = (newTodo) => {
  const id = todos.length + 1;
  newTodo = {id: id, ...newTodo}
  todos.push(newTodo);
  return newTodo;
};

const updateItem = (id, updatedData) => {
  const index = todos.findIndex((item) => item.id == id);
  todos[index] = { id: Number(id), ...updatedData };
  return todos[index];
};

const deleteItem = (id) => {
  const index = todos.findIndex((item) => item.id == id);
  if (index == -1) return false;
  todos.splice(index, 1);
  console.log(todos)
  return true;
};

module.exports = {
  getAllTodos,
  getTodoById,
  addItem,
  updateItem,
  deleteItem,
};
