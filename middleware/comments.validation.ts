import type { NextFunction, Request, Response } from "express";
import { readAuthorId, readBody, readText } from "./validation.ts";

export function validateNewComment(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  req.body = {
    body: readText(body.body, "body", 1000),
    authorId: readAuthorId(body.authorId),
  };
  next();
}

export function validateCommentChanges(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  req.body = { body: readText(body.body, "body", 1000) };
  next();
}
