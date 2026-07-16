"use strict";
const Joi = require("joi");

const reviewSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  user_id: Joi.string().hex().length(24).required(),
  rating: Joi.number().min(1).max(5).required(),
  review_text: Joi.string(),
  created_at: Joi.date()
});

module.exports = { reviewSchema };
