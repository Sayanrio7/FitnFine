const fs = require("fs");
const path = require("path");

async function generate() {
  try {
    const res = await fetch(
      "https://fitnfinenode.apdux.online/api/masterProduct/fetchAllProduct"
    );

    const data = await res.json();
    const products = data.products || data.msg || [];

    fs.writeFileSync(
      path.join(__dirname, "../src/data/products.json"),
      JSON.stringify(products, null, 2)
    );

    console.log("✅ Products saved for sitemap");
  } catch (err) {
    console.error(err);
  }
}

generate();