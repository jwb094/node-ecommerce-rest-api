import { pool } from "../config/db.js";
import type { PoolClient } from "pg";
export async function fetchAllCategories() {
  const result =
    await pool.query(`SELECT id, name, slug, description, created_at, updated_at
FROM categories
ORDER BY name ASC;`);
console.log(result.rows);
  return result.rows;
}

export async function featchCatgeoryByID(categoryId:number, client?: PoolClient){
    const db = client ?? pool;

    const result = await db.query(`
        SELECT * from category 
        WHERE id = $1;`, [categoryId]);
        
    return result.rows[0];
}


export async function createCategory(
    name:string,
    description:string,
    slug:string,
){
    const result = await pool.query(
        `INSERT INTO categories (name, description, slug) 
        VALUES ($1, $2, $3)`,
        [
            name,
            description,
            slug,
        ]);
}

export async function deleteCategory(categoryId:number){

}