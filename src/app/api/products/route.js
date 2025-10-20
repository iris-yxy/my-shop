// src/app/api/products/route.js
import clientPromise from "../../../../lib/mongodb";

export async function GET(req) {
  try {
    const client = await clientPromise;
    const db = client.db("myshop");

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const q = searchParams.get("q")?.trim().toLowerCase() || "";
    const minPrice = parseFloat(searchParams.get("minPrice") || "0");
    const maxPrice = parseFloat(searchParams.get("maxPrice") || "1000000");

    const query = {
      price: { $gte: minPrice, $lte: maxPrice },
    };

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { slug: { $regex: q, $options: "i" } },
      ];
    }

    const cursor = db.collection("products").find(query);

    const products = await cursor
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    const totalCount = await db.collection("products").countDocuments(query);
    const totalPages = Math.ceil(totalCount / limit);

    return new Response(
      JSON.stringify({ products: products || [], totalPages }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("/api/products error:", err);
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}