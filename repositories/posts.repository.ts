import { pool } from "../db/pool.ts";
import { handleConstraintError } from "./constraints.ts";
import type { NewPost, Post, PostChanges, PostFilters } from "../types/posts.ts";

type PostRow = {
  id: number;
  title: string;
  body: string;
  author_id: number;
  display_name: string;
  comments_count: number;
  created_at: Date;
};

function toPost(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    commentsCount: row.comments_count,
    createdAt: row.created_at.toISOString(),
  };
}

const selectPost = `
  SELECT p.id, p.title, p.body, p.author_id, p.created_at,
         u.display_name, COUNT(c.id)::int AS comments_count
  FROM posts p
  JOIN users u ON u.id = p.author_id
  LEFT JOIN comments c ON c.post_id = p.id`;

const orderBy = {
  new: "p.created_at DESC, p.id DESC",
  old: "p.created_at ASC, p.id ASC",
  title: "p.title ASC, p.id ASC",
};

export async function findAll(filters: PostFilters) {
  const conditions: string[] = [];
  const values: (string | number)[] = [];

  if (filters.authorId !== undefined) {
    values.push(filters.authorId);
    conditions.push(`p.author_id = $${values.length}::bigint`);
  }
  if (filters.q) {
    values.push(filters.q);
    conditions.push(`strpos(lower(p.title), lower($${values.length})) > 0`);
  }

  const where = conditions.length ? "WHERE " + conditions.join(" AND ") : "";
  values.push(filters.limit, (filters.page - 1) * filters.limit);

  const result = await pool.query<PostRow>(
    `${selectPost}
     ${where}
     GROUP BY p.id, u.display_name
     ORDER BY ${orderBy[filters.sort]}
     LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values,
  );
  return result.rows.map(toPost);
}

export async function exists(id: number) {
  const result = await pool.query<{ id: number }>("SELECT id FROM posts WHERE id = $1::bigint", [id]);
  return result.rowCount === 1;
}

export async function findById(id: number) {
  const result = await pool.query<PostRow>(
    `${selectPost}
     WHERE p.id = $1::bigint
     GROUP BY p.id, u.display_name`,
    [id],
  );
  const row = result.rows[0];
  return row && toPost(row);
}

export async function create(post: NewPost) {
  const result = await pool.query<{ id: number }>(
    `INSERT INTO posts (title, body, author_id)
     SELECT $1, $2, id FROM users WHERE id = $3::bigint
     RETURNING id`,
    [post.title, post.body, post.authorId],
  ).catch(handleConstraintError);
  return result.rows[0]?.id;
}

export async function update(id: number, changes: PostChanges) {
  const result = await pool.query(
    `UPDATE posts
     SET title = COALESCE($1, title), body = COALESCE($2, body)
     WHERE id = $3::bigint`,
    [changes.title, changes.body, id],
  );
  return result.rowCount === 1;
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM posts WHERE id = $1::bigint", [id]);
  return result.rowCount === 1;
}
