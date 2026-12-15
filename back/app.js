const express = require("express");
const app = express();
const videojuegosRouter = require("./controllers/videojuegos.js");
const logger = require("./utils/logger");
const mongoose = require("mongoose");



app.use(express.static("dist"));
app.use(express.json());
app.use("/api/videojuegos", videojuegosRouter);

module.exports = app