import { PoolClient } from "pg";
import { pool } from "../config/db.js";
import type { Order, OrderCount, OrderItem } from "../types/order.types.js";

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

export async function getAllOrders(
  limit: number,
  offset: number,
): Promise<Order[]> {
  const orders = await pool.query<Order>(
    `
      SELECT *
      FROM orders
      ORDER BY created_at DESC
      LIMIT $1
      OFFSET $2;`,
      [limit, offset],
  );

  return orders.rows;
}



export async function getOrdersCount(): Promise<number> {
  const result = await pool.query<OrderCount>(
    `
      SELECT COUNT (*)
      FROM orders;
    `
  );

  return Number(result.rows[0].count);
}
