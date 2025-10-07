const express = require("express");
const todoRoutes = require("./routes/todoRoutes");
const { loggerMiddleware } = require("./middleware/loggerMiddleware");
const connectDB = require("./db");
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("./services/userQueries");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/todos", todoRoutes);
app.use(loggerMiddleware);

app.get("/users", async (req, res) => {
  try {
    const db = await connectDB();
    const users = await getUsers(db);
    if (!users) return res.status(404).json({ message: "Users not found" });
    res.json(users);
  } catch (error) {
    console.log(error);
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const db = await connectDB();
    const user = await getUserById(db, req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.log(error);
  }
});

app.post("/users", async (req, res) => {
  try {
    const db = await connectDB();
    const users = await createUser(db);
    if (!users) return res.status(404).json({ message: "User not found" });
    res.json(users);
  } catch (error) {
    console.log(error);
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const db = await connectDB();
    const user = await updateUser(db, req.params.id, req.body);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.log(error);
  }
});

app.delete("/users/:id", async (req, res) => {
  res.json(user);
  try {
    const db = await connectDB();
    const user = await deleteUser(db, req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    console.log(error);
  }
});




app.use((err, req, res, next) => {
  console.log(err);
  next();
});

app.get("/user", (req, res, next) => {
  const user = true;
  if (!user) {
    const err = new Error("User is not found!");
    err.status = 404;
    return next(err);
  }

  res.json({ name: "Ansab" });
});

//Error handling
app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(err.status).json({ success: false, message: err.message });
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
