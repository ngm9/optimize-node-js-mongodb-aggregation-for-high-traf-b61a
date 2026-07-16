"use strict";
const mongoose = require("mongoose");

const connStr = "mongodb://reviewUser:reviewPass@mongodb:27017/reviews_db?authSource=admin";

const connectDb = async () => {
  await mongoose.connect(connStr, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000
  });
  mongoose.set('strictQuery', true);
};

module.exports = { connectDb };
