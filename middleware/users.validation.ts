import type { NextFunction, Request, Response } from "express";
import { ValidationError } from "../types/errors.ts";
import type { UserChanges } from "../types/users.ts";
import { readBody, readText } from "./validation.ts";

function readEmail(value: unknown) {
  const email = readText(value, "email");
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    throw new ValidationError("В email нужен один знак @ и не должно быть пробелов");
  }
  return email;
}

export function validateNewUser(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  req.body = {
    email: readEmail(body.email),
    displayName: readText(body.displayName, "displayName", 50),
  };
  next();
}

export function validateUserChanges(req: Request, res: Response, next: NextFunction) {
  const body = readBody(req.body);
  const changes: UserChanges = {};
  if (body.email !== undefined) {
    changes.email = readEmail(body.email);
  }
  if (body.displayName !== undefined) {
    changes.displayName = readText(body.displayName, "displayName", 50);
  }
  if (changes.email === undefined && changes.displayName === undefined) {
    throw new ValidationError("Укажите email или displayName");
  }
  req.body = changes;
  next();
}
