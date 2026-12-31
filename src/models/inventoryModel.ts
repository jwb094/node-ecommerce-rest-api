import { pool } from "../config/db.js";
import { StockInventory } from "../types/products.js";



export async function getInventory(): Promise<StockInventory[]>{

  const result = await pool.query<StockInventory>(`
    SELECT id,name,sku,stock_quantity
    FROM products
    WHERE deleted_at IS NULL  
    AND is_active = true  
  `);
    return result.rows;
}