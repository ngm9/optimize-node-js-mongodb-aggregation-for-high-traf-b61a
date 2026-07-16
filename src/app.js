"use strict";
const express = require("express");
const apiRoutes = require("./routes/api");
const { errorHandler } = require("./middleware/middleware");

const app = express();
app.use(express.json());
app.use("/reviews", apiRoutes);

app.get('/healthz', (req, res) => res.json({ status: 'ok' }));

app.use(errorHandler);

module.exports = app;
