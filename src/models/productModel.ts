import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import type { Product } from "../types/products.js";
import { AppError } from "../utils/AppError.js";
import { Cart } from "../types/cart.js";

/** fetchAllProducts implementation.
 */
export async function fetchAllProducts(): Promise<Product[]> {
  const result = await pool.query<Product>(`
    SELECT id, name, category_id, description, sku,
        price, stock_quantity, is_active,
        created_at, updated_at, deleted_at
    FROM products
    WHERE is_active = TRUE
    AND deleted_at IS NULL
    ORDER BY name ASC;
    `);
  return result.rows;
}

/** getProductById implementation.
 * @param productId - Function input.
 * @param client - Function input.
 */
export async function getProductById(
  productId: string,
  client?: PoolClient,
): Promise<Product> {
  const db = client ?? pool;

  const result = await db.query<Product>(
    `
    SELECT id, name,category_id, description,sku, 
    price, stock_quantity, is_active, 
    created_at, updated_at,deleted_at
    FROM products
    WHERE id = $1
    AND deleted_at IS NULL;
  `,
    [productId],
  );

  const product = result.rows[0];

  if (!product) {
    throw new AppError("Product cannot be found", 404);
  }

  return product;
}

/** newProduct implementation.
 * @param category_id - Function input.
 * @param name - Function input.
 * @param sku - Function input.
 * @param price - Function input.
 * @param stock_quantity - Function input.
 * @param description - Function input.
 */
export async function newProduct(
  category_id: string,
  name: string,
  sku: string,
  price: string,
  stock_quantity: number,
  description: string | null,
): Promise<Product> {
  const result = await pool.query<Product>(
    `
      INSERT INTO products (name,category_id, description,sku, price, stock_quantity)
      VALUES ($1, $2, $3,$4,$5,$6)
      RETURNING id,name,category_id, description,sku, price, stock_quantity, is_active, created_at, updated_at,deleted_at;
      `,
    [name, category_id, description ?? null, sku, price, stock_quantity],
  );

  return result.rows[0];
}

/** updateProductById implementation.
 * @param productId - Function input.
 * @param category_id - Function input.
 * @param name - Function input.
 * @param sku - Function input.
 * @param price - Function input.
 * @param stock_quantity - Function input.
 * @param description - Function input.
 */
export async function updateProductById(
  productId: string,
  category_id: string,
  name: string,
  sku: string,
  price: string,
  stock_quantity: number,
  description: string | null,
): Promise<Product> {
  const result = await pool.query<Product>(
    `
      UPDATE products 
      SET name = $1,
          category_id = $2,
          description = $3,
          sku = $4,
          price = $5,
          stock_quantity = $6,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $7 AND deleted_at IS NULL
      RETURNING id,name,category_id, description,sku, price, stock_quantity, is_active, created_at, updated_at,deleted_at;
    `,
    [name, category_id, description, sku, price, stock_quantity, productId],
  );

  const updatedProduct = result.rows[0];
  if (!updatedProduct) {
    throw new AppError("Product not found.", 404);
  }

  return updatedProduct;
}

/** deductProductStock implementation.
 * @param productId - Function input.
 * @param quantity - Function input.
 * @param client - Function input.
 */
export async function deductProductStock(
  productId: string,
  quantity: number,
  client?: PoolClient,
): Promise<Product | undefined> {
  const db = client ?? pool;

  const result = await db.query<Product>(
    `UPDATE products
    SET stock_quantity = stock_quantity - $1
    WHERE id = $2
    AND stock_quantity >= $1
    RETURNING *;`,
    [quantity, productId],
  );
  const product = result.rows[0];

  if (!product) {
    const existingProduct = await db.query(
      "SELECT id FROM products WHERE id = $1",
      [productId],
    );

    if (!existingProduct.rows[0]) {
      throw new AppError("Product not found.", 404);
    }

    throw new AppError("Insufficient stock.", 409);
  }
  return product;
}

/** softDeleteProductById implementation.
 * @param productId - Function input.
 */
export async function softDeleteProductById(
  productId: string,
): Promise<Product> {
  const result = await pool.query<Product>(
    `
      UPDATE products 
      SET deleted_at = CURRENT_TIMESTAMP,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $1 AND deleted_at IS NULL
      RETURNING id,name,category_id, description,sku, price, stock_quantity, is_active, created_at, updated_at,deleted_at;
    `,
    [productId],
  );

  const deletedProduct = result.rows[0];

  if (!deletedProduct) {
    throw new AppError("Product not found.", 404);
  }

  return deletedProduct;
}

/** deleteProductById implementation.
 * @param productId - Function input.
 */
export async function deleteProductById(productId: string): Promise<void> {
  const result = await pool.query(
    `
      DELETE FROM products
      WHERE id = $1
      AND deleted_at IS NOT NULL;
    `,
    [productId],
  );

  if (result.rowCount === 0) {
    throw new AppError("Product not found in recycle bin.", 404);
  }
}

/**
 * Retrieves products that have been soft-deleted.
 *
 * @returns A promise that resolves to the deleted products.
 */
export async function getSoftDeletedProducts(): Promise<Product[]> {
  const result = await pool.query<Product>(`
    SELECT id, name, category_id, description, sku,
        price, stock_quantity, is_active,
        created_at, updated_at, deleted_at
    FROM products
    WHERE deleted_at IS NOT NULL
    ORDER BY deleted_at DESC;
    `);
  return result.rows;
}

/**
 * Restores a soft-deleted product by clearing its deletion timestamp.
 *
 * @param productId - The ID of the product to restore.
 * @returns A promise that resolves to the restored product.
 */
export async function restoreProductById(productId: string): Promise<Product> {
  const result = await pool.query<Product>(
    `
      UPDATE products 
      SET deleted_at = NULL,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
        AND deleted_at IS NOT NULL
      RETURNING id,name,category_id, description,sku, price, stock_quantity, is_active, created_at, updated_at,deleted_at;
    `,
    [productId],
  );
  const restoredProduct = result.rows[0];
  if (!restoredProduct) {
    throw new AppError("Product not restored.", 404);
  }

  return result.rows[0];
}

/** convertCart implementation.
 * @param cartId - Function input.
 * @param client - Function input.
 */
export async function convertCart(
  cartId: string,
  client: PoolClient,
): Promise<Cart> {
  const db = client;
  const result = await db.query<Cart>(
    `
      UPDATE carts 
      SET status = 'converted',
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      AND status = 'active'
      RETURNING *;
    `,
    [cartId],
  );

  return result.rows[0];
}

/** convertCartToActive implementation.
 * @param cartId - Function input.
 * @param client - Function input.
 */
export async function convertCartToActive(cartId: string, client: PoolClient) {
  const db = client ?? pool;
  const result = await db.query<Product>(
    `
      UPDATE carts 
      SET status = 'active',
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
        AND status = active
      RETURNING *;
    `,
    [cartId],
  );

  return result.rows[0];
}

/** restoreProductStock implementation.
 * @param productId - Function input.
 * @param quantity - Function input.
 * @param client - Function input.
 */
export async function restoreProductStock(
  productId: string,
  quantity: number,
  client: PoolClient,
): Promise<Product | undefined> {
  // Your implementation

  const result = await client.query<Product>(
  `
      UPDATE products 
      SET stock_quantity = stock_quantity + $1
      WHERE id = $2 
      RETURNING *;
    `,
    [quantity,productId]);
  return result.rows[0];
}
