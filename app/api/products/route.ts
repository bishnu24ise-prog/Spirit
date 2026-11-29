import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { PRODUCTS, CraftProduct } from "@/data/seedData";

export async function GET() {
  const db = await getDb();
  if (!db) {
    return NextResponse.json({
      success: true,
      source: "seed_fallback",
      products: PRODUCTS
    });
  }

  try {
    const col = db.collection<CraftProduct>("products");
    const count = await col.countDocuments();
    if (count < PRODUCTS.length) {
      for (const p of PRODUCTS) {
        await col.updateOne({ id: p.id }, { $set: p }, { upsert: true });
      }
    }

    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .sort({ id: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      source: "mongodb",
      products: docs
    });
  } catch (err: any) {
    return NextResponse.json({
      success: true,
      source: "seed_fallback",
      error: err?.message,
      products: PRODUCTS
    });
  }
}

export async function POST(req: Request) {
  try {
    const product: CraftProduct = await req.json();
    if (!product?.id || !product?.title) {
      return NextResponse.json(
        { success: false, error: "Invalid product payload" },
        { status: 400 }
      );
    }

    const db = await getDb();
    if (!db) {
      return NextResponse.json({
        success: true,
        source: "local_only",
        product
      });
    }

    const col = db.collection<CraftProduct>("products");
    await col.updateOne({ id: product.id }, { $set: product }, { upsert: true });

    return NextResponse.json({
      success: true,
      source: "mongodb",
      product
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to save product" },
      { status: 500 }
    );
  }
}
