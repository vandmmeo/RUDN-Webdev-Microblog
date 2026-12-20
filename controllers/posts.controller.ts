import type { Request, Response } from "express";
import * as posts from "../services/posts.service.ts";
import { ValidationError } from "../types/errors.ts";
import type { BodyRequest, IdResponse } from "../types/http.ts";
import type { NewPost, PostChanges, PostFilters } from "../types/posts.ts";
import { positiveInteger } from "./params.ts";

function readFilters(query: Request["query"]): PostFilters {
  const authorId = query.authorId === undefined
    ? undefined
    : positiveInteger(query.authorId, "authorId");
  const limit = query.limit === undefined ? 10 : positiveInteger(query.limit, "limit");
  const page = query.page === undefined ? 1 : positiveInteger(query.page, "page");
  if (limit > 50) {
    throw new ValidationError("limit не может быть больше 50");
  }

  const sort = typeof query.sort === "string" ? query.sort.trim() : query.sort;
  if (sort !== undefined && sort !== "new" && sort !== "old" && sort !== "title") {
    throw new ValidationError("sort должен быть new, old или title");
  }

  const q = query.q ?? "";
  if (typeof q !== "string" || q.includes("\0")) {
    throw new ValidationError("q должен быть строкой");
  }

  return { authorId, q: q.trim(), sort: sort ?? "new", limit, page };
}

export async function getPosts(req: Request, res: Response) {
  const filters = readFilters(req.query);
  res.json(await posts.getPosts(filters));
}

export async function getPost(req: Request, res: IdResponse) {
  res.json(await posts.getPost(res.locals.id));
}

export async function createPost(req: BodyRequest<NewPost>, res: Response) {
  const post = await posts.createPost(req.body);
  res.status(201).json(post);
}

export async function updatePost(req: BodyRequest<PostChanges>, res: IdResponse) {
  res.json(await posts.updatePost(res.locals.id, req.body));
}

export async function deletePost(req: Request, res: IdResponse) {
  await posts.deletePost(res.locals.id);
  res.status(204).end();
}
