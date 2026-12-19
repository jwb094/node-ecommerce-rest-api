import type { PoolClient } from "pg";
import { pool } from "../config/db.js";
import type { Product } from "../types/products.js";
import { AppError } from "../utils/AppError.js";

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

export async function createProduct(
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

export async function softDeleteProduct(productId: string): Promise<Product> {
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

export async function deleteProductById(productId: string): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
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

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Retrieves products that have been soft-deleted.
 *
 * @returns A promise that resolves to the deleted products.
 */
export async function getDeletedProducts(): Promise<Product[]> {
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
