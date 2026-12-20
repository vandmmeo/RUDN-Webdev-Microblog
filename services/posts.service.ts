import * as posts from "../repositories/posts.repository.ts";
import { NotFoundError, ValidationError } from "../types/errors.ts";
import type { NewPost, PostChanges, PostFilters } from "../types/posts.ts";

export function getPosts(filters: PostFilters) {
  return posts.findAll(filters);
}

export async function getPost(id: number) {
  const post = await posts.findById(id);
  if (!post) {
    throw new NotFoundError("Пост не найден");
  }
  return post;
}

export async function createPost(data: NewPost) {
  const id = await posts.create(data);
  if (id === undefined) {
    throw new ValidationError("Такого автора нет");
  }
  return getPost(id);
}

export async function updatePost(id: number, changes: PostChanges) {
  const updated = await posts.update(id, changes);
  if (!updated) {
    throw new NotFoundError("Пост не найден");
  }
  return getPost(id);
}

export async function deletePost(id: number) {
  const deleted = await posts.remove(id);
  if (!deleted) {
    throw new NotFoundError("Пост не найден");
  }
}
