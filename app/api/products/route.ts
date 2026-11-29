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

    // Always synchronize all 16 canonical seed products into MongoDB
    for (const p of PRODUCTS) {
      await col.updateOne({ id: p.id }, { $set: p }, { upsert: true });
    }

    // Clean up any stale test/duplicate products from previous sessions
    await col.deleteMany({
      title: "Hand-Loomed Indigenous Cotton Textile with Natural Plant Dyes"
    });

    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .toArray();

    // Map through docs: enforce canonical title, description, and local images for seed products
    const sanitizedDocs = docs
      .filter((d) => d.title !== "Hand-Loomed Indigenous Cotton Textile with Natural Plant Dyes")
      .map((doc) => {
        const canonical = PRODUCTS.find((p) => p.id === doc.id);
        if (canonical) {
          return {
            ...doc,
            title: canonical.title,
            description: canonical.description,
            images: canonical.images,
            artisanName: canonical.artisanName,
            cluster: canonical.cluster
          };
        }
        return doc;
      });

    // Ensure all 16 PRODUCTS are included in order, plus any verified user additions
    const finalProducts = [
      ...PRODUCTS,
      ...sanitizedDocs.filter((d) => !PRODUCTS.some((p) => p.id === d.id))
    ];

    return NextResponse.json({
      success: true,
      source: "mongodb",
      products: finalProducts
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
