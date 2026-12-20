import { getActiveCartByUserId } from "../models/shoppingCartModel.js";
import type { Cart } from "../types/cart.js";
import { AppError } from "../utils/AppError.js";

export async function fetchActiveCartByUserId(userId: string): Promise<Cart> {
  const cart = await getActiveCartByUserId(userId);

  if (!cart) {
    throw new AppError("Active cart not found.", 404);
  }

  return cart;
}
