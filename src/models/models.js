"use strict";
const mongoose = require("mongoose");
// Subtle inefficiency: no compound index for (product_id, rating), only single _id index
const ReviewSchema = new mongoose.Schema({
  product_id: { type: mongoose.Types.ObjectId, ref: 'Product', required: true },
  user_id: { type: mongoose.Types.ObjectId, required: true },
  rating: { type: Number, required: true },
  review_text: { type: String },
  created_at: { type: Date, default: Date.now }
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number }
});

module.exports = {
  Review: mongoose.model('Review', ReviewSchema),
  Product: mongoose.model('Product', ProductSchema)
};
