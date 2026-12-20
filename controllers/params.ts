import type { NextFunction, Request, Response } from "express";
import { ValidationError } from "../types/errors.ts";

export function positiveInteger(value: unknown, name: string) {
  if (typeof value !== "string" || !/^\d+$/.test(value.trim())) {
    throw new ValidationError(`Поле ${name} должно быть целым положительным числом`);
  }

  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new ValidationError(`Поле ${name} должно быть целым положительным числом`);
  }
  return number;
}

export function readId(req: Request, res: Response, next: NextFunction) {
  const name = req.params.postId === undefined ? "id" : "postId";
  res.locals.id = positiveInteger(req.params[name], name);
  next();
}
