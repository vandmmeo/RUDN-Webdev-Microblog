import { DatabaseError } from "pg";
import { ConflictError, NotFoundError, ValidationError } from "../types/errors.ts";

export function handleConstraintError(error: unknown): never {
  if (error instanceof DatabaseError) {
    if (error.code === "23505" && error.constraint === "users_email_key") {
      throw new ConflictError("Этот email уже занят");
    }
    if (error.code === "23503") {
      if (error.constraint === "comments_post_id_fkey") {
        throw new NotFoundError("Пост не найден");
      }
      if (error.constraint === "posts_author_id_fkey" || error.constraint === "comments_author_id_fkey") {
        throw new ValidationError("Такого автора нет");
      }
    }
  }
  throw error;
}
