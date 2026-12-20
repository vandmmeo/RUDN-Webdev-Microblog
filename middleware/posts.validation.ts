import type { NextFunction, Request, Response } from "express";
import { ValidationError } from "../types/errors.ts";
import type { PostChanges } from "../types/posts.ts";
import { readAuthorId, readBody, readText } from "./validation.ts";

export function validateNewPost(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  req.body = {
    title: readText(body.title, "title", 100),
    body: readText(body.body, "body", 5000),
    authorId: readAuthorId(body.authorId),
  };
  next();
}

export function validatePostChanges(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  const changes: PostChanges = {};
  if (body.title !== undefined) {
    changes.title = readText(body.title, "title", 100);
  }
  if (body.body !== undefined) {
    changes.body = readText(body.body, "body", 5000);
  }
  if (changes.title === undefined && changes.body === undefined) {
    throw new ValidationError("Укажите title или body");
  }
  req.body = changes;
  next();
}
