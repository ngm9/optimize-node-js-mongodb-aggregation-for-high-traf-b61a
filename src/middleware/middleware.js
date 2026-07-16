"use strict";
// Basic error handler: does not distinguish validation/query errors
function errorHandler(err, req, res, next) {
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
}

module.exports = { errorHandler };
