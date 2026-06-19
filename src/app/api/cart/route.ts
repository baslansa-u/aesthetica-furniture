import { NextResponse } from "next/server";
import { cartService } from "@/features/cart/cart-service";
import { auth } from "@/lib/auth";
import { cookies } from "next/headers";

async function getIdentifiers() {
  const session = await auth();
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("cart_session")?.value;
  return { userId: session?.user?.id, sessionId };
}

export async function GET() {
  try {
    const { userId, sessionId } = await getIdentifiers();
    const cart = await cartService.getCart(userId, sessionId);
    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart GET error");
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId, sessionId } = await getIdentifiers();

    if (!userId && !sessionId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { productId, variant } = body;
    const quantity = parseInt(body.quantity, 10);

    if (!productId || typeof productId !== "string") {
      return NextResponse.json({ error: "Invalid productId" }, { status: 400 });
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }

    // Resolve the cart that belongs to this user/session — never trust cartId from client
    const cart = await cartService.getCart(userId, sessionId);
    const item = await cartService.addItem(cart.id, productId, quantity, variant);
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Cart POST error");
    return NextResponse.json({ error: "Failed to add item" }, { status: 500 });
  }
}
