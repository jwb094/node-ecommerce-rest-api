import { pool } from "../config/db.js";
import { InventoryStockUpdate } from "../types/inventory.js";
import { Product, StockInventory } from "../types/products.js";

export async function getInventory(): Promise<StockInventory[]> {
  const result = await pool.query<StockInventory>(`
    SELECT id,name,sku,stock_quantity
    FROM products
    WHERE deleted_at IS NULL  
    AND is_active = true  
  `);
  return result.rows;
}

export async function adjustInventoryStockQuantity(
  productId: string,
  quantity: number,
): Promise<InventoryStockUpdate | undefined> {
  const result = await pool.query<InventoryStockUpdate>(
    `
      UPDATE products
      SET stock_quantity = stock_quantity + $1,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
        AND stock_quantity + $1 >= 0
        AND deleted_at IS NULL
      RETURNING id, name, stock_quantity;
  `,
    [quantity, productId],
  );
  return result.rows[0];
}

export async function getInventoryByProductId(
  productId: string,
): Promise<InventoryStockUpdate | undefined > {
  const result = await pool.query<InventoryStockUpdate>(
    `
    SELECT id,name,sku,stock_quantity
    FROM products
    WHERE id = $1
    AND deleted_at IS NULL  
    AND is_active = true  
  `,
    [productId],
  );
  return result.rows[0];
}
