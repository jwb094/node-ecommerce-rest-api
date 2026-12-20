import { pool } from "../config/db.js";
import type { Cart } from "../types/cart.js";



export async function getActiveCartByUserId(
    userId:string
): Promise<Cart | undefined>{
     const result = await pool.query<Cart>(
            `
        SELECT *
        FROM carts
        WHERE user_id = $1
        AND status = 'active';
      `,
        [userId],
      );

      return result.rows[0];
    
}