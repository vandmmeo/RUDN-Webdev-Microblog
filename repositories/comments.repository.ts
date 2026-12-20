import { pool } from "../db/pool.ts";
import { handleConstraintError } from "./constraints.ts";
import type { Comment, NewComment } from "../types/comments.ts";

type CommentRow = {
  id: number;
  post_id: number;
  body: string;
  author_id: number;
  display_name: string;
  created_at: Date;
};

function toComment(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString(),
  };
}

const selectComment = `
  SELECT c.id, c.post_id, c.body, c.author_id, c.created_at, u.display_name
  FROM comments c
  JOIN users u ON u.id = c.author_id`;

export async function findByPost(postId: number) {
  const result = await pool.query<CommentRow>(
    `${selectComment}
     WHERE c.post_id = $1
     ORDER BY c.created_at, c.id`,
    [postId],
  );
  return result.rows.map(toComment);
}

export async function findById(id: number) {
  const result = await pool.query<CommentRow>(
    `${selectComment} WHERE c.id = $1::bigint`,
    [id],
  );
  const row = result.rows[0];
  return row && toComment(row);
}

export async function create(postId: number, comment: NewComment) {
  const result = await pool.query<{ id: number }>(
    `INSERT INTO comments (post_id, body, author_id)
     SELECT $1, $2, id FROM users WHERE id = $3::bigint
     RETURNING id`,
    [postId, comment.body, comment.authorId],
  ).catch(handleConstraintError);
  return result.rows[0]?.id;
}

export async function update(id: number, body: string) {
  const result = await pool.query(
    "UPDATE comments SET body = $1 WHERE id = $2::bigint",
    [body, id],
  );
  return result.rowCount === 1;
}

export async function remove(id: number) {
  const result = await pool.query("DELETE FROM comments WHERE id = $1::bigint", [id]);
  return result.rowCount === 1;
}
