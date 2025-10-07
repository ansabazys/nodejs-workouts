const express = require("express");
const todoRoutes = require("./routes/todoRoutes");   
const { loggerMiddleware } = require("./middleware/loggerMiddleware");
const app = express();
const PORT = 5000;



app.use((err, req, res, next) => {
    console.log(err)
    next()
})

app.use(express.json());
app.use("/todos", todoRoutes)
// app.use(loggerMiddleware)



app.get("/user", (req, res, next) => {
    const user = true;
    if(!user) {
        const err = new Error("User is not found!")
        err.status = 404;
        return next(err)
    }

    res.json({name: "Ansab"})
})

//Error handling
app.use((err, req, res, next) => {
    console.log(err.message)
    res.status(err.status).json({success: false, message: err.message})
})


app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));


