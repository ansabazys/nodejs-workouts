const express = require("express")
const router = express.Router()
const todoController = require("../controllers/todoControllers")
const { loggerMiddleware } = require("../middleware/loggerMiddleware")


router.use((req, res, next) => {
    console.log(req.path)
})

router.get("/", loggerMiddleware ,todoController.getTodos)
router.get("/:id", todoController.getTodo)
router.post("/", todoController.createTodo)
router.put("/:id", todoController.updateTodo)
router.delete("/:id" ,todoController.deleteTodo)

module.exports = router;