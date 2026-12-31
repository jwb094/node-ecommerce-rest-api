import { PoolClient } from "pg";
import { pool } from "../config/db.js";
import type { Cart } from "../types/cart.js";
import type { CartItem } from "../types/cartItems.js";
import { Product } from "../types/products.js";
import { AppError } from "../utils/AppError.js";
import { getProductById } from "./productModel.js";

/**
 * Finds the user's active cart, if one exists.
 *
 * @param userId - ID of the cart owner.
 * @returns The active cart, or `undefined` if none exists.
 */
export async function getActiveCartByUserId(
  userId: string,
  client?:PoolClient,
): Promise<Cart | undefined> {
  const db = client ?? pool;
  const result = await db.query<Cart>(
    `
        SELECT *
        FROM carts
        WHERE user_id = $1
        AND status = 'active'
        FOR UPDATE;
      `,
    [userId],
  );

  return result.rows[0];
}

/**
 * Creates an active cart for a user.
 *
 * @param userId - ID of the cart owner.
 * @returns The newly created cart.
 */
export async function createCart(userId: string): Promise<Cart> {
  const result = await pool.query<Cart>(
    `
        INSERT INTO carts (user_id, status)
        VALUES ($1, 'active')
        RETURNING *;
        `,
    [userId],
  );

  return result.rows[0];
}

/**
 * Adds a product to an active cart, limiting its quantity to available stock.
 *
 * @param userId - ID of the cart owner.
 * @param cartId - ID of the active cart to update.
 * @param productId - ID of the product to add.
 * @param quantity - Number of units to add.
 * @returns The updated cart item and whether the requested quantity was stock-limited.
 * @throws {AppError} If the cart or product is unavailable, or existing quantity exceeds stock.
 */
export async function addProductToCart(
  userId: string,
  cartId: string,
  productId: string,
  quantity: number,
): Promise<{ cartItem: CartItem; stockLimited: boolean }> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Verify cart ownership and lock it while the transaction updates its items.
    const cartResult = await client.query(
      `
      SELECT id
      FROM carts
      WHERE id = $1
        AND user_id = $2
        AND status = 'active'
      FOR UPDATE;
        `,
      [cartId, userId],
    );

    if (cartResult.rows.length === 0) {
      throw new AppError("Active cart not found.", 404);
    }

    // Lock the product row to prevent concurrent additions from overselling stock.
    const productResult = await client.query(
      `
    SELECT id, stock_quantity, is_active, deleted_at
    FROM products
    WHERE id = $1
    FOR UPDATE;
  `,
      [productId],
    );

    const product = productResult.rows[0];

    if (!product) {
      throw new AppError("Product not found.", 404);
    }

    if (!product.is_active || product.deleted_at !== null) {
      throw new AppError("Product is not available.", 409);
    }

    if (product.stock_quantity === 0) {
      throw new AppError("Product is out of stock.", 409);
    }

    // Read the current quantity so the requested amount can be added to it.
    const existingProductInCart = await client.query(
      `
      SELECT id, cart_id, product_id, quantity
      FROM cart_items
      WHERE cart_id = $1 AND product_id = $2;
      `,
      [cartId, productId],
    );

    const existingCartItem = existingProductInCart.rows[0];

    const existingQuantity = existingCartItem?.quantity ?? 0;

    if (existingQuantity > product.stock_quantity) {
      throw new AppError(
        `Only ${product.stock_quantity} units are currently available. Your cart already contains ${existingQuantity}.`,
        409,
      );
    }

    const requestedTotal = existingQuantity + quantity;

    const finalQuantity = Math.min(requestedTotal, product.stock_quantity);

    const stockLimited = requestedTotal > product.stock_quantity;

    const result = await client.query<CartItem>(
      `
      INSERT INTO cart_items (cart_id, product_id, quantity)
      VALUES ($1, $2, $3)
      ON CONFLICT (cart_id, product_id)
      DO UPDATE
      SET
        quantity = EXCLUDED.quantity,
        updated_at = CURRENT_TIMESTAMP
      RETURNING *;
        `,
      [cartId, productId, finalQuantity],
    );

    await client.query("COMMIT");
    return {
      cartItem: result.rows[0],
      stockLimited,
    };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

/**
 * Updates a product's quantity in an active cart.
 *
 * @param userId - ID of the cart owner.
 * @param cartId - ID of the active cart to update.
 * @param productId - ID of the product to update.
 * @param quantity - Requested product quantity.
 * @returns The updated cart item and whether the quantity was limited by stock.
 * @throws {AppError} If the cart, product, or cart item is unavailable.
 */
export async function updateProductQuantityInCart(
  userId: string,
  cartId: string,
  productId: string,
  quantity: number,
): Promise<{ cartItem: CartItem; stockLimited: boolean }> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Verify that the cart belongs to the authenticated user and is active.
    const cartResult = await client.query(
      `
      SELECT id
      FROM carts
      WHERE id = $1
        AND user_id = $2
        AND status = 'active'
      FOR UPDATE;
        `,
      [cartId, userId],
    );

    if (cartResult.rows.length === 0) {
      throw new AppError("Active cart not found.", 404);
    }

    // Lock the product row while checking available stock.
    const productResult = await client.query<Product>(
      `
    SELECT id, stock_quantity, is_active, deleted_at
    FROM products
    WHERE id = $1
    FOR UPDATE;
  `,
      [productId],
    );

    const product = productResult.rows[0];

    if (!product) {
      throw new AppError("Product not found.", 404);
    }

    if (!product.is_active || product.deleted_at !== null) {
      throw new AppError("Product is not available.", 409);
    }

    if (product.stock_quantity === 0) {
      throw new AppError("Product is out of stock.", 409);
    }

    // Verify that the product already exists in the cart.
    const existingProductInCart = await client.query<CartItem>(
      `
      SELECT id, cart_id, product_id, quantity
      FROM cart_items
      WHERE cart_id = $1 AND product_id = $2
      FOR UPDATE;
      `,
      [cartId, productId],
    );

    if (existingProductInCart.rows.length === 0) {
      throw new AppError("Product not found in cart.", 404);
    }

    const stockLimited = quantity > product.stock_quantity;
    const finalQuantity = Math.min(quantity, product.stock_quantity);

    const productUpdate = await client.query<CartItem>(
      `
      UPDATE cart_items
      SET
        quantity = $1,
        updated_at = CURRENT_TIMESTAMP
      WHERE cart_id = $2 AND product_id = $3
      RETURNING *;
      `,
      [finalQuantity, cartId, productId],
    );

    await client.query("COMMIT");

    return {
      cartItem: productUpdate.rows[0],
      stockLimited,
    };
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

/**
 * Removes a product from an active cart.
 *
 * @param userId - ID of the cart owner.
 * @param cartId - ID of the active cart.
 * @param productId - ID of the product to remove.
 * @returns The removed cart item.
 * @throws {AppError} If the cart or cart item is not found.
 */
export async function removeProductFromCart(
  userId: string,
  cartId: string,
  productId: string,
): Promise<CartItem> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Verify that the cart belongs to the authenticated user and is active.
    const cartResult = await client.query(
      `
      SELECT id
      FROM carts
      WHERE id = $1
        AND user_id = $2
        AND status = 'active'
      FOR UPDATE;
        `,
      [cartId, userId],
    );

    if (cartResult.rows.length === 0) {
      throw new AppError("Active cart not found.", 404);
    }

    // Delete cart item record.
    const deleteResult = await client.query<CartItem>(
      `
      DELETE FROM cart_items
      WHERE cart_id = $1 AND product_id = $2
      RETURNING *;
      `,
      [cartId, productId],
    );

    if (deleteResult.rows.length === 0) {
      throw new AppError("Product not found in cart.", 404);
    }

    await client.query("COMMIT");
    return deleteResult.rows[0];
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

/**
 * Removes all products from an active cart.
 *
 * @param userId - ID of the cart owner.
 * @param cartId - ID of the active cart to clear.
 * @returns The cart items removed from the cart.
 * @throws {AppError} If the cart is not active or does not belong to the user.
 */
export async function clearCart(
  userId: string,
  cartId: string,
): Promise<CartItem[]> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const activeCart = await client.query<Cart>(
      `
        SELECT *
        FROM carts
        WHERE user_id = $1
          AND status = 'active'
          AND id = $2
        FOR UPDATE;
      `,
      [userId, cartId],
    );

    if (activeCart.rows[0].id !== cartId) {
      throw new AppError("Active cart not found.", 404);
    }

    // Verify that the cart belongs to the authenticated user and is active.
    const deleteCartResult = await client.query<CartItem>(
      `
      DELETE FROM cart_items
      WHERE cart_id = $1
      RETURNING *
      `,
      [cartId],
    );

    await client.query("COMMIT");
    return deleteCartResult.rows;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

/**
 * Calculates the total value of all products in a cart.
 *
 * @param cartId - ID of the cart to calculate.
 * @returns The cart total, including the sum of item prices and quantities.
 */
export async function calculateCartTotal(
  cartId: string,
): Promise<{ cart_total: string | number }> {
  const result = await pool.query<{ cart_total: string | number }>(
    `
    SELECT
    COALESCE(SUM(p.price * ci.quantity),0) AS cart_total
    FROM cart_items ci
    JOIN products p ON p.id = ci.product_id
    WHERE ci.cart_id = $1;
      `,
    [cartId],
  );

  return result.rows[0];
}

type CartItemForCheckout = {
  cart_id: string;
  product_id: string;
  quantity: number;
  name: string;
  price: string;
  stock_quantity: number;
  is_active: boolean;
  deleted_at: Date | null;
};

/** getCartItemsForCheckout implementation.
 * @param cartId - Function input.
 * @param client - Function input.
 */
export async function getCartItemsForCheckout(
  cartId: string,
  client: PoolClient,
): Promise<CartItemForCheckout[]> {
  const cartItems = await client.query<CartItemForCheckout>(
    `
        SELECT cart_id,product_id,quantity,
        prd.name,
        prd.price,
        prd.stock_quantity,
        prd.is_active,
        prd.deleted_at
        FROM cart_items
        JOIN products prd
        ON cart_items.product_id = prd.id
        WHERE cart_items.cart_id = $1
        FOR UPDATE OF cart_items, prd;
      `,
    [cartId],
  );

  return cartItems.rows;
}
