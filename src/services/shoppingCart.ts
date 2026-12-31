import {
  addProductToCart,
  createCart,
  getActiveCartByUserId,
  removeProductFromCart,
  updateProductQuantityInCart,
  clearCart,
  calculateCartTotal
} from "../models/shoppingCartModel.js";
import type { Cart } from "../types/cart.js";
import { CartItem } from "../types/cartItems.js";
import { AppError } from "../utils/AppError.js";

/**
 * Retrieves a user's active cart.
 *
 * @param userId - ID of the cart owner.
 * @returns The user's active cart.
 * @throws {AppError} If the user has no active cart.
 */
export async function fetchActiveCartByUserId(userId: string): Promise<Cart> {
  const cart = await getActiveCartByUserId(userId);

  if (!cart) {
    throw new AppError("Active cart not found.", 404);
  }

  return cart;
}

/**
 * Returns the user's active cart, creating one if needed.
 *
 * @param userId - ID of the cart owner.
 * @returns The active cart and whether this call created it.
 */
export async function createActiveCart(
  userId: string,
): Promise<{ cart: Cart; created: boolean }> {
  try {
    const activeCart = await getActiveCartByUserId(userId);

    // Reuse an existing active cart instead of creating a duplicate.
    if (activeCart) {
      return {
        cart: activeCart,
        created: false,
      };
    }

    const newCart = await createCart(userId);

    return {
      cart: newCart,
      created: true,
    };
  } catch (error) {
    // Another request may have created the active cart after the initial lookup.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "23505"
    ) {
      const existingCart = await getActiveCartByUserId(userId);

      if (existingCart) {
        return {
          cart: existingCart,
          created: false,
        };
      }
    }

    throw error;
  }
}

/** addItemToCart implementation.
 * @param userId - Function input.
 * @param productId - Function input.
 * @param quantity - Function input.
 */
export async function addItemToCart(
  userId: string,
  productId: string,
  quantity: number,
): Promise<{ cartItem: CartItem; stockLimited: boolean }> {
  // Retrieve active cart
  const activeCart = await fetchActiveCartByUserId(userId);
  // Add product using the model
  const result = await addProductToCart(
    userId,
    activeCart.id,
    productId,
    quantity,
  );

  return result;
}

/** updateCartItemQuantity implementation.
 * @param userId - Function input.
 * @param productId - Function input.
 * @param quantity - Function input.
 */
export async function updateCartItemQuantity(
  userId: string,
  productId: string,
  quantity: number,
): Promise<{
  cartItem: CartItem;
  stockLimited: boolean;
  message: string;
}> {
  const activeCart = await fetchActiveCartByUserId(userId);

  const result = await updateProductQuantityInCart(
    userId,
    activeCart.id,
    productId,
    quantity,
  );

  return {
    cartItem: result.cartItem,
    stockLimited: result.stockLimited,
    message: !result.stockLimited
      ? "Cart item quantity updated successfully."
      : "Quantity adjusted to available stock.",
  };
}

/** eraseProductFromCart implementation.
 * @param userId - Function input.
 * @param productId - Function input.
 */
export async function eraseProductFromCart(
  userId: string,
  productId: string,
): Promise<{ message: string }> {
  const activeCart = await fetchActiveCartByUserId(userId);

  await removeProductFromCart(userId, activeCart.id, productId);

  return {
    message: "Cart item removed from cart successfully.",
  };
}

/** clearCustomerCart implementation.
 * @param userId - Function input.
 */
export async function clearCustomerCart(
  userId: string,
): Promise<{ message: string }> {
  const activeCart = await fetchActiveCartByUserId(userId);

  await clearCart(userId, activeCart.id);

  return {
    message: "Cart cleared successfully.",
  };
}


/** getCartTotal implementation.
 * @param userId - Function input.
 */
export async function getCartTotal(
  userId: string,
): Promise<{ cart_total: string| number }> {
  const activeCart = await fetchActiveCartByUserId(userId);

  const cartTotalAmount = await calculateCartTotal(activeCart.id);

  return {
    cart_total: cartTotalAmount.cart_total,
  };
}
