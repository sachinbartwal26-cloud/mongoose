const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes); //Jab bhi request "/api/users" se start ho, to userRoutes ko de do.

module.exports = app;