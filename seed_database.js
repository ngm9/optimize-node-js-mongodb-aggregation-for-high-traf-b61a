// MongoDB init file for docker-entrypoint
// Populates Product & millions-scale Review collection, omits performance indexes
module.exports = async function () {
  const conn = await globalThis.db;

  // Product catalog (50 products)
  const productDocs = Array.from({ length: 50 }).map((_, i) => ({
    name: `Product ${i + 1}`,
    category: ['Electronics', 'Books', 'Home', 'Clothing'][i % 4],
    price: ((i + 2) * 13)
  }));
  const prods = await conn.collection("products").insertMany(productDocs);

  // 2 million reviews, randomly distributed
  const batch = [];
  for (let i = 0; i < 2000000; i++) {
    batch.push({
      product_id: prods.insertedIds[(i % 50)],
      user_id: { $oid: ((i % 5000) + 111111111111111111111111).toString().padStart(24, '0') },
      rating: Math.floor(Math.random() * 5) + 1,
      review_text: `Review ${i + 1}`,
      created_at: new Date(Date.now() - Math.floor(Math.random() * 900000000))
    });
    if (batch.length === 10000) {
      await conn.collection("reviews").insertMany(batch);
      batch.length = 0;
    }
  }
  if (batch.length) {
    await conn.collection("reviews").insertMany(batch);
  }
};
