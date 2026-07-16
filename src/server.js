"use strict";
const app = require("./app");
const http = require("http");
const { connectDb } = require("./database");

const port = 3000;

connectDb()
  .then(() => {
    http.createServer(app).listen(port, () => {
      console.log(`Review API listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB!", err);
    process.exit(1);
  });
