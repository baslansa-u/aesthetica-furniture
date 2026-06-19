import { NextResponse } from "next/server";
import { cartService } from "@/features/cart/cart-service";
import { auth } from "@/lib/auth";
import { cookies } from "next/headers";

async function getSessionId() {
  const cookieStore = await cookies();
  return cookieStore.get("cart_session")?.value;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ itemId: string }> }
) {
  try {
    const session = await auth();
    const sessionId = await getSessionId();
    if (!session?.user?.id && !sessionId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { itemId } = await params;
    const body = await request.json();
    const quantity = parseInt(body.quantity, 10);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
    }

    const item = await cartService.updateItem(itemId, quantity);
    return NextResponse.json(item);
  } catch (error) {
    console.error("Cart PATCH error");
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ itemId: string }> }
) {
  try {
    const session = await auth();
    const sessionId = await getSessionId();
    if (!session?.user?.id && !sessionId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { itemId } = await params;
    await cartService.removeItem(itemId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Cart DELETE error");
    return NextResponse.json({ error: "Failed to remove item" }, { status: 500 });
  }
}
