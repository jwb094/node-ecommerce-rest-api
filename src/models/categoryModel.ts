import { pool } from "../config/db.js";
import type { PoolClient } from "pg";
import type { Category } from "../types/category.js";
import { AppError } from "../utils/AppError.js";
export async function fetchAllCategories(): Promise<Category[]> {
  const result =
    await pool.query(`SELECT id, name, slug, description, created_at, updated_at
FROM categories
ORDER BY name ASC;`);
  return result.rows;
}

export async function featchCategoryByID(
  categoryId: number,
  client?: PoolClient,
): Promise<Category> {
  const db = client ?? pool;

  const result = await db.query<Category>(
    `
        SELECT * from categories 
        WHERE id = $1;`,
    [categoryId],
  );

  return result.rows[0];
}

export async function createCategory(
  name: string,
  slug: string,
  description?: string | null,
) {
  const client = await pool.connect();

  try {
    //1
    await client.query("BEGIN");
    //2
    const result = await pool.query(
      `INSERT INTO categories (name, description, slug) 
        VALUES ($1, $2, $3)
           RETURNING id;`,
      [name, description, slug],
    );

    const newCategoryId = result.rows[0].id;

    const newlyCreatedCategory = await featchCategoryByID(
      newCategoryId,
      client,
    );

    await client.query("COMMIT");

    return newlyCreatedCategory;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function deleteCategoryById(categoryId: number) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // 2. Verify that the movie exists.
    const existingCategory = await featchCategoryByID(categoryId, client);

    if (!existingCategory) {
      throw new AppError("Category not found.", 404);
    }

    await client.query(
      `
      DELETE FROM categories
      WHERE id = $1
    `,
      [categoryId],
    );

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function updateCategoryById(
  categoryId: number,
  name: string,
  slug: string,
  description: string | null,
): Promise<Category> {
  const recentlyUpdateCatgeory = await pool.query<Category>(
    `
        UPDATE categories
          SET
    name = $1,
    slug = $2,
    description = $3,
    updated_at = CURRENT_TIMESTAMP
  WHERE id = $4
  RETURNING id, name, slug, description, created_at, updated_at;`,
    [name, slug, description, categoryId],
  );

  const updatedCategory = recentlyUpdateCatgeory.rows[0];
  if (!updatedCategory) {
    throw new AppError("Category not found.", 404);
  }

  return updatedCategory;
}
