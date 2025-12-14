const express = require("express");

const app = express();

app.use(express.json());

// models
require("./models/service.model");

// routes
const serviceRoutes = require("./routes/service.routes");
const staffRoutes = require("./routes/staff.routes");
app.use("/services", serviceRoutes);
app.use("/staff", staffRoutes);

app.get("/", (req, res) => {
  res.send("Service Management API is running");
});

module.exports = app;
