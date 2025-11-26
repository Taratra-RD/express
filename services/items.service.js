import { pool } from "../database/connection.js";

export async function getAllItems() {
  const [rows] = await pool.query(`
    SELECT items.*, cities.name AS city_name
    FROM items
    INNER JOIN cities ON items.city_id = cities.id
  `);
  return rows;
}

export async function createItem(data) {
  const { title, price, surface, city_id, owner_id, tenant_id } = data;

  const [result] = await pool.query(
    `INSERT INTO items (title, price, surface, city_id, owner_id, tenant_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, price, surface, city_id, owner_id, tenant_id]
  );

  const insertedId = result.insertId;

  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [insertedId]);
  return rows[0];
}


export async function getItemById(id) {
  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]);
  return rows[0];
}

export async function updateItemById(id, data) {
  const { title, price, surface, city_id, owner_id, tenant_id } = data;

  await pool.query(
    `UPDATE items 
     SET title = ?, price = ?, surface = ?, city_id = ?, owner_id = ?, tenant_id = ?
     WHERE id = ?`,
    [title, price, surface, city_id, owner_id, tenant_id, id]
  );

  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]);
  return rows[0];
}

export async function deleteItemById(id) {
  await pool.query('DELETE FROM items WHERE id = ?', [id]);
  return { success: true };
}

