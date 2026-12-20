import * as comments from "../repositories/comments.repository.ts";
import * as posts from "../repositories/posts.repository.ts";
import { NotFoundError, ValidationError } from "../types/errors.ts";
import type { NewComment } from "../types/comments.ts";

async function checkPost(postId: number) {
  if (!(await posts.exists(postId))) {
    throw new NotFoundError("Пост не найден");
  }
}

async function getComment(id: number) {
  const comment = await comments.findById(id);
  if (!comment) {
    throw new NotFoundError("Комментарий не найден");
  }
  return comment;
}

export async function getComments(postId: number) {
  await checkPost(postId);
  return comments.findByPost(postId);
}

export async function createComment(postId: number, data: NewComment) {
  await checkPost(postId);
  const id = await comments.create(postId, data);
  if (id === undefined) {
    throw new ValidationError("Такого автора нет");
  }
  return getComment(id);
}

export async function updateComment(id: number, body: string) {
  const updated = await comments.update(id, body);
  if (!updated) {
    throw new NotFoundError("Комментарий не найден");
  }
  return getComment(id);
}

export async function deleteComment(id: number) {
  const deleted = await comments.remove(id);
  if (!deleted) {
    throw new NotFoundError("Комментарий не найден");
  }
}
