### Task Overview
You will enhance an existing e-commerce REST API that manages millions of product reviews. The /reviews/top-rated endpoint aggregates reviews to report the highest-rated products, but suffers from slow query response times due to inefficient aggregation pipeline design, missing indexes, and unoptimized asynchronous handling in Node.js. Given the real-world scale and performance requirements of the platform, you must identify the reasons for slowdowns and resolve them without changing public API contracts or breaking business logic. Architectural choices will affect reliability and scalability as user load grows.

### Objectives
- Optimize MongoDB schemas and indexes for the Review collection to support fast aggregation on product_id, rating, and timestamp fields.
- Refactor the aggregation pipeline used by /reviews/top-rated to efficiently leverage indexes, minimize scanned documents, and return correct results quickly.
- Ensure all asynchronous operations in the API handler use async/await.
- Implement robust error handling so failed queries or timeouts return meaningful, non-blocking errors to the API client.
- Maintain the integrity of existing API endpoints and expected outputs for product reviews and analytics.

### How to Verify
- Use Postman or curl to compare /reviews/top-rated endpoint response times before and after your changes.
- Check MongoDB explain() output on the aggregation for index usage and reduced scanned documents.
- Validate queries for product review analytics scale linearly (not exponentially) as new reviews are added.
- Confirm robust handling of database or query errors through API responses and server logs.
- Inspect code for async/await best practices, promise chain hygiene, and maintainable module boundaries.

### Helpful Tips
- Consider organizing business logic, routing, and MongoDB query construction in distinct modules for easier debugging and adaptation.
- Analyze the current aggregation pipeline with explain() to spot stages blocking index usage or causing large collection scans.
- Think about the read/write patterns: Which fields are most often queried, filtered, or grouped?
- Explore using compound indexes and early $match filters to restrict aggregation scope before grouping and sorting.
- Review error propagation, connection management, and await patterns to guarantee non-blocking execution and correct Promise handling.
