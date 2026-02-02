const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const connectDB = require("./config/db");
const User = require("./models/User");
const Task = require("./models/Task");

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // delete old data
    await User.deleteMany();
    await Task.deleteMany();

    console.log("Old users & tasks deleted ✅");

    // create sample user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("123456", salt);

    const user = await User.create({
      name: "Demo User",
      email: "demo@gmail.com",
      password: hashedPassword,
    });

    console.log("Sample user created ✅");

    // create sample tasks
    const tasks = [
      {
        user: user._id,
        title: "Create Kanban Board UI",
        description: "Make To Do, In Progress, Done columns",
        status: "To Do",
      },
      {
        user: user._id,
        title: "Add Drag and Drop",
        description: "Use React DnD to move tasks between columns",
        status: "To Do",
      },
      {
        user: user._id,
        title: "Create JWT Auth",
        description: "Register/Login with JWT token",
        status: "In Progress",
      },
      {
        user: user._id,
        title: "Build Task CRUD API",
        description: "Create/Get/Update/Delete tasks in backend",
        status: "In Progress",
      },
      {
        user: user._id,
        title: "Move tasks to Done",
        description: "Change status to Done after completion",
        status: "Done",
      },
      {
        user: user._id,
        title: "Write README File",
        description: "Mention API routes, setup steps and credentials",
        status: "Done",
      },
    ];

    await Task.insertMany(tasks);

    console.log("Sample tasks inserted ✅");
    console.log("✅ Seeding Completed Successfully!");
    console.log("Sample Credentials:");
    console.log("Email: demo@gmail.com");
    console.log("Password: 123456");

    process.exit();
  } catch (error) {
    console.error("Seeding failed ❌", error.message);
    process.exit(1);
  }
};

seedData();
