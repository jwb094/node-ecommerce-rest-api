import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import {
  createOrder,
  createOrderItem,
  getAllOrders,
  getOrderById,
  getOrderItemsByOrderId,
  getOrdersByUserId,
  getOrdersCount,
  updateOrderPaymentStatus,
  updateOrderStatus,
} from "../models/orderModel.js";
import {
  convertCart,
  deductProductStock,
  restoreProductStock,
} from "../models/productModel.js";
import {
  getActiveCartByUserId,
  getCartItemsForCheckout,
} from "../models/shoppingCartModel.js";
import { Order, OrderItem } from "../types/order.types.js";
import { AppError } from "../utils/AppError.js";

/**
 * Checks out a user's active cart, creates an order, and updates inventory.
 *
 * @param userId - ID of the user checking out.
 * @param shippingAddress - Address to use for the order.
 * @returns The newly created order.
 * @throws {AppError} If the user has no active cart, the cart is empty, a product is unavailable,
 * or there is insufficient stock.
 */
export async function checkoutCart(userId: string, shippingAddress: string) {
  const client = await pool.connect();
  try {
    // Keep order creation, inventory updates, and cart conversion atomic.
    await client.query("BEGIN");

    const userCart = await getActiveCartByUserId(userId, client);

    if (!userCart) {
      throw new AppError("No active Cart", 404);
    }

    const cartItems = await getCartItemsForCheckout(userCart.id, client);

    if (cartItems.length === 0) {
      throw new AppError("Your cart is empty.", 400);
    }
    // check product availability via stock quantity,is_Active and deleted_At
    for (const element of cartItems) {
      if (!element.is_active || element.deleted_at !== null) {
        throw new AppError("Product not available.", 404);
      }

      if (element.quantity > element.stock_quantity) {
        throw new AppError(
          `Insufficient stock for ${element.name}. Only ${element.stock_quantity} units are available.`,
          409,
        );
      }
    }

    //Get subtotal of order
    const orderTotal = cartItems.reduce((accumulator, element) => {
      const priceInPence = BigInt(element.price.replace(".", ""));
      const quantity = BigInt(element.quantity);

      const subtotal = priceInPence * quantity;

      return accumulator + subtotal;
    }, 0n);

    //format Order in pound and pence
    const formattedOrderTotal =
      (orderTotal / 100n).toString() +
      "." +
      (orderTotal % 100n).toString().padStart(2, "0");

    const newOrder = await createOrder(
      userId,
      formattedOrderTotal,
      shippingAddress,
      client,
    );

    for (const element of cartItems) {
      await createOrderItem(
        newOrder.id,
        element.product_id,
        element.name,
        element.price,
        element.quantity,
        client,
      );
      // Deduct the ordered quantity after the earlier stock check.
      await deductProductStock(element.product_id, element.quantity, client);
    }

    const cartConverted = await convertCart(userCart.id, client);

    if (!cartConverted) {
      throw new AppError(
        "Unable to complete checkout because the cart is no longer active.",
        409,
      );
    }
    await client.query("COMMIT");
    return newOrder;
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

/** getOrderByIdForUser implementation.
 * @param orderId - Function input.
 * @param userId - Function input.
 * @param userRole - Function input.
 */
export async function getOrderByIdForUser(
  orderId: string,
  userId: string,
  userRole: "customer" | "admin",
): Promise<Order> {
  const order = await getOrderById(orderId);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  if (userRole !== "admin" && order.user_id !== userId) {
    throw new AppError("Order not found", 404);
  }

  return order;
}

/** getOrderHistory implementation.
 * @param userId - Function input.
 */
export async function getOrderHistory(userId: string): Promise<Order[]> {
  // Your implementation
  const order = await getOrdersByUserId(userId);

  return order;
}

/** getOrderItemsForUser implementation.
 * @param orderId - Function input.
 * @param userId - Function input.
 * @param userRole - Function input.
 */
export async function getOrderItemsForUser(
  orderId: string,
  userId: string,
  userRole: "customer" | "admin",
): Promise<OrderItem[]> {
  const order = await getOrderByIdForUser(orderId, userId, userRole);

  const items = await getOrderItemsByOrderId(order.id);

  return items;
}

/** getOrders implementation.
 * @param limit - Function input.
 * @param page - Function input.
 * @param status - Function input.
 */
export async function getOrders(
  limit: number,
  page: number,
  status?: string,
): Promise<{
  orders: Order[];
  totalOrders: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}> {
  const offset = (page - 1) * limit;

  const orders = await getAllOrders(limit, offset, status);

  const totalOrders = await getOrdersCount(status);

  const totalPages = Math.ceil(totalOrders / limit);

  return {
    orders,
    totalOrders,
    totalPages,
    currentPage: page,
    limit,
  };
}

/** changeOrderStatus implementation.
 * @param orderId - Function input.
 * @param status - Function input.
 */
export async function changeOrderStatus(
  orderId: string,
  status: Order["status"],
): Promise<Order> {
  // Your implementation
  const order = await getOrderById(orderId);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  if (order.status === "delivered" || order.status === "cancelled") {
    throw new AppError(
      `Cannot update an order with status: ${order.status}`,
      409,
    );
  }

  const orderUpdated = await updateOrderStatus(order.id, status);

  if (!orderUpdated) {
    throw new AppError("Order status update unsuccessful", 404);
  }

  return orderUpdated;
}

/** changeOrderPaymentStatus implementation.
 * @param orderId - Function input.
 * @param paymentStatus - Function input.
 * @param client - Function input.
 */
export async function changeOrderPaymentStatus(
  orderId: string,
  paymentStatus: Order["payment_status"],
  client?: PoolClient,
): Promise<Order> {
  
  const allowedTransitions: Record<
    Order["payment_status"],
    Order["payment_status"][]
  > = {
    pending: ["paid", "failed"],
    failed: ["pending", "paid"],
    paid: ["refunded"],
    refunded: [],
  };
  const order = await getOrderById(orderId, client, false);

  if (!order) {
    throw new AppError("Order not found", 409);
  }

  if (!allowedTransitions[order.payment_status].includes(paymentStatus)) {
    throw new AppError("Invalid payment status transition", 409);
  }

  const updatedOrder = await updateOrderPaymentStatus(
    orderId,
    paymentStatus,
    client,
  );
  if (!updatedOrder) {
    throw new AppError("Order payment status update unsuccessful", 404);
  }
  return updatedOrder;
}

/** cancelOrder implementation.
 * @param orderId - Function input.
 * @param userId - Function input.
 * @param userRole - Function input.
 */
export async function cancelOrder(
  orderId: string,
  userId: string,
  userRole: "customer" | "admin",
): Promise<Order> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const order = await getOrderById(orderId, client, true);

    //check that order exist and ownership if either admin or logged in user is the owner of the order
    if (!order) {
      throw new AppError("Order not found", 404);
    }

    if (userRole !== "admin" && order.user_id !== userId) {
      throw new AppError("Order not found", 404);
    }
    if (!["pending", "processing"].includes(order.status)) {
      throw new AppError(
        `Cannot cancel an order with status: ${order.status}`,
        409,
      );
    }

    //get the order items and restore each product stock count
    const items = await getOrderItemsByOrderId(order.id, client);

    for (const item of items) {
      if (item.product_id !== null) {
        const restoredProduct = await restoreProductStock(
          item.product_id,
          item.quantity,
          client,
        );
        if (!restoredProduct) {
          throw new AppError("Unable to restore stock for an order item.", 409);
        }
      }
    }

    const cancelledOrder = await updateOrderStatus(
      order.id,
      "cancelled",
      client,
    );

    if (!cancelledOrder) {
      throw new AppError("Order cancellation failed", 409);
    }

    await client.query("COMMIT");
    return cancelledOrder;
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
