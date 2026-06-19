import { NextResponse } from "next/server";
import { productService } from "@/features/products/product-service";
import type { ProductFilters } from "@/types/product";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: ProductFilters = {
      category: searchParams.get("category") ?? undefined,
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
      page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
      limit: searchParams.get("limit") ? Number(searchParams.get("limit")) : 12,
      sort: (searchParams.get("sort") as ProductFilters["sort"]) ?? "featured",
    };

    const result = await productService.getProducts(filters);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Products API error");
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
