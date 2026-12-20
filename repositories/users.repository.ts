import { DatabaseError } from "pg";
import { pool } from "../db/pool.ts";
import { ConflictError } from "../types/errors.ts";
import type { NewUser, User, UserChanges } from "../types/users.ts";

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  created_at: Date;
};

function toUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString(),
  };
}

export async function findAll() {
  const result = await pool.query<UserRow>("SELECT * FROM users ORDER BY id");
  return result.rows.map(toUser);
}

export async function findById(id: number) {
  const result = await pool.query<UserRow>("SELECT * FROM users WHERE id = $1::bigint", [id]);
  const row = result.rows[0];
  return row && toUser(row);
}

async function save(sql: string, values: (string | number | undefined)[]) {
  try {
    const result = await pool.query<UserRow>(sql, values);
    const row = result.rows[0];
    return row && toUser(row);
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23505") {
      throw new ConflictError("Этот email уже занят");
    }
    throw error;
  }
}

export function create(user: NewUser) {
  return save(
    "INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING *",
    [user.email, user.displayName],
  );
}

export function update(id: number, changes: UserChanges) {
  return save(
    `UPDATE users
     SET email = COALESCE($1, email), display_name = COALESCE($2, display_name)
     WHERE id = $3::bigint
     RETURNING *`,
    [changes.email, changes.displayName, id],
  );
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM users WHERE id = $1::bigint", [id]);
  return result.rowCount === 1;
}
