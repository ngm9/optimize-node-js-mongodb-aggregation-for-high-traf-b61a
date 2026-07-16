"use strict";
// Helper: currently not used, but could be used for input validation, formatting, caching.

async function validateId(id) {
  // Placeholder for ObjectId validation logic
  return /^[a-f0-9]{24}$/.test(id);
}

module.exports = { validateId };
