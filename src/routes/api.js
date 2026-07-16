"use strict";
const router = require("express").Router();
const { Review, Product } = require("../models/models");

// Subtle inefficiency: aggregation pipeline does not use $match early, no index on product_id/rating, full scan
router.get("/top-rated", async (req, res, next) => {
  try {
    // Aggregates average rating for each product, sorts, returns top N
    // No $match – always runs over all reviews
    const topProducts = await Review.aggregate([
      {
        $group: {
          _id: "$product_id",
          avgRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 }
        }
      },
      // No $match for review count threshold, no projection for required output
      { $sort: { avgRating: -1, reviewCount: -1 } },
      { $limit: 10 }
    ]);

    // Inefficient, N additional queries to lookup products
    const products = [];
    for (const item of topProducts) {
      const product = await Product.findById(item._id);
      products.push({
        product: product ? product.name : 'Unknown',
        avgRating: item.avgRating,
        reviewCount: item.reviewCount
      });
    }
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// Standard create review endpoint
router.post("/", async (req, res, next) => {
  try {
    // No input validation, trusting all/any fields
    const review = await Review.create(req.body);
    res.status(201).json({ _id: review._id });
  } catch (err) {
    next(err);
  }
});

// List reviews by product
router.get("/product/:productId", async (req, res, next) => {
  try {
    // No pagination, no projection, returns all reviews (could be thousands)
    const reviews = await Review.find({ product_id: req.params.productId });
    res.json(reviews);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
