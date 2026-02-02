const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();
const taskRoutes = require("./routes/taskRoutes");


app.use(cors());
app.use(express.json());

// connect database
connectDB();

// auth routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


// test route
app.get("/", (req, res) => {
  res.send("Kanban Backend is Running ✅");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
