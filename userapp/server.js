const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors")
const axios = require("axios");

const authRouter = require('./routes/auth'); // ✔ correct

// const dashboardRoutes = require("./routers/dashboard");

const app = express();
app.use(express.json());
app.use(cors())

app.use("/auth", authRouter);
// app.use("/dashboard", dashboardRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/jwtdemo")
  .then(() => {
    console.log("DB connected successfully");
  })
  
app.listen(4000, () => console.log("Server running on port 3000"));

// Example of using axios to make a POST request to the register endpoint
// await axios.post("http://localhost:3000/auth/register", { ... });