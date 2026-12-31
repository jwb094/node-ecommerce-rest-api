import { PoolClient } from "pg";
import { pool } from "../config/db.js";
import type { Order, OrderCount, OrderItem } from "../types/order.types.js";

/** createOrder implementation.
 * @param userId - Function input.
 * @param totalAmount - Function input.
 * @param shippingAddress - Function input.
 * @param client - Function input.
 */
export async function createOrder(
  userId: string,
  totalAmount: string,
  shippingAddress: string,
  client?: PoolClient,
): Promise<Order> {
  const db = client ?? pool;

  const newOrder = await db.query<Order>(
    `
      INSERT INTO orders (user_id,
      total_amount,
      shipping_address)
      VALUES ($1, $2, $3)
      RETURNING *;
      `,
    [userId, totalAmount, shippingAddress],
  );

  return newOrder.rows[0];
}

/** createOrderItem implementation.
 * @param orderId - Function input.
 * @param productId - Function input.
 * @param productName - Function input.
 * @param unitPrice - Function input.
 * @param quantity - Function input.
 * @param client - Function input.
 */
export async function createOrderItem(
  orderId: string,
  productId: string,
  productName: string,
  unitPrice: string,
  quantity: number,
  client?: PoolClient,
): Promise<OrderItem> {
  const db = client ?? pool;
  const newOrderItem = await db.query<OrderItem>(
    `
      INSERT INTO order_items (order_id,
      product_id,
      product_name,
      unit_price,
      quantity)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
      `,
    [orderId, productId, productName, unitPrice, quantity],
  );

  return newOrderItem.rows[0];
}

/** getOrderById implementation.
 * @param orderId - Function input.
 * @param client - Function input.
 */
export async function getOrderById(
  orderId: string,
  client?: PoolClient,
  lock = false,
): Promise<Order | undefined> {
  const db = client ?? pool;

  const result = await db.query<Order>(
    `
      SELECT *
      FROM orders
      WHERE id = $1
      ${lock ? "FOR UPDATE" : ""};
    `,
    [orderId],
  );

  return result.rows[0];
}

/** getOrdersByUserId implementation.
 * @param userId - Function input.
 * @param client - Function input.
 */
export async function getOrdersByUserId(
  userId: string,
  client?: PoolClient,
): Promise<Order[]> {
  const db = client ?? pool;

  const customerOrderHistory = await db.query<Order>(
    `
      SELECT *
      FROM orders
      WHERE user_id = $1
      ORDER BY created_at DESC;`,
    [userId],
  );

  return customerOrderHistory.rows;
}

/** getOrderItemsByOrderId implementation.
 * @param orderId - Function input.
 * @param client - Function input.
 */
export async function getOrderItemsByOrderId(
  orderId: string,
  client?: PoolClient,
): Promise<OrderItem[]> {
  const db = client ?? pool;

  const customerOrderItems = await db.query<OrderItem>(
    `
      SELECT *
      FROM order_items
      WHERE order_id = $1;`,
    [orderId],
  );

  return customerOrderItems.rows;
}

/** updateOrderStatus implementation.
 * @param orderId - Function input.
 * @param status - Function input.
 * @param client - Function input.
 */
export async function updateOrderStatus(
  orderId: string,
  status: Order["status"],
  client?: PoolClient,
): Promise<Order | undefined> {
  const db = client ?? pool;

  const result = await db.query<Order>(
    `
      UPDATE orders
      SET status = $1,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *;
    `,
    [status, orderId],
  );

  return result.rows[0];
}


/** updateOrderPaymentStatus implementation.
 * @param orderId - Function input.
 * @param paymentStatus - Function input.
 * @param client - Function input.
 */
export async function updateOrderPaymentStatus(
  orderId: string,
  paymentStatus: Order["payment_status"],
  client?: PoolClient,
): Promise<Order | undefined> {
  const db = client ?? pool;

  const result = await db.query<Order>(
    `
      UPDATE orders
      SET payment_status = $1,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING *;
    `,
    [paymentStatus, orderId],
  );

  return result.rows[0];
}

/** getAllOrders implementation.
 * @param limit - Function input.
 * @param offset - Function input.
 * @param status - Function input.
 */
export async function getAllOrders(
  limit: number,
  offset: number,
  status?: string,
): Promise<Order[]> {
  const values: (number | string)[] = [limit, offset];

  let whereClause = "";

  if (status) {
    values.push(status);
    whereClause = "WHERE status = $3";
  }

  const orders = await pool.query<Order>(
    `
      SELECT *
      FROM orders
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $1
      OFFSET $2;
    `,
    values,
  );

  return orders.rows;
}

/** getOrdersCount implementation.
 * @param status - Function input.
 */
export async function getOrdersCount(
  status?: string,
): Promise<number> {
  let whereClause = "";
  const values: string[] = [];

  if (status) {
    values.push(status);
    whereClause = "WHERE status = $1";
  }

  const result = await pool.query<OrderCount>(
    `
      SELECT COUNT(*) AS count
      FROM orders
      ${whereClause};
    `,
    values,
  );

  return Number(result.rows[0].count);
}
