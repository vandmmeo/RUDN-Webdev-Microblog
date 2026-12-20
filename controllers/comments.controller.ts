import type { Request } from "express";
import * as comments from "../services/comments.service.ts";
import type { CommentChanges, NewComment } from "../types/comments.ts";
import type { BodyRequest, IdResponse } from "../types/http.ts";

export async function getComments(req: Request, res: IdResponse) {
  res.json(await comments.getComments(res.locals.id));
}

export async function createComment(req: BodyRequest<NewComment>, res: IdResponse) {
  const comment = await comments.createComment(res.locals.id, req.body);
  res.status(201).json(comment);
}

export async function updateComment(req: BodyRequest<CommentChanges>, res: IdResponse) {
  res.json(await comments.updateComment(res.locals.id, req.body.body));
}

export async function deleteComment(req: Request, res: IdResponse) {
  await comments.deleteComment(res.locals.id);
  res.status(204).end();
}
