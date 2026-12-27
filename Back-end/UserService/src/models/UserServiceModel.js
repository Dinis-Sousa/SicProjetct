
import db from "../config/database.js";

export const createUser = async (name, email, password, role) => {
  const [result] = await db.execute(
    `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, ?)`,
    [name, email, password, role]
  );

  return result.insertId;
};

export const findUserByEmail = async (email) => {
  const [rows] = await db.execute(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};

export const findUserById = async (id) => {
  const [rows] = await db.execute(
    `SELECT id, name, email, created_at
     FROM users WHERE id = ?`,
    [id]
  );

  return rows[0];
};

export const updateUser = async (id, name, email) => {
  await db.execute(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );

  return findUserById(id);
};

export const deleteUser = async (id) => {
  await db.execute(
    "DELETE FROM users WHERE id = ?",
    [id]
  );
};
