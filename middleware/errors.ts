import type { NextFunction, Request, Response } from "express";
import { ConflictError, NotFoundError, ValidationError } from "../types/errors.ts";

export function unknownRoute(req: Request, res: Response) {
  res.status(404).json({ error: "Маршрут не найден" });
}

export function handleError(error: unknown, req: Request, res: Response, next: NextFunction) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ValidationError) {
    res.status(400).json({ error: error.message });
  } else if (error instanceof NotFoundError) {
    res.status(404).json({ error: error.message });
  } else if (error instanceof ConflictError) {
    res.status(409).json({ error: error.message });
  } else if (error instanceof URIError) {
    res.status(400).json({ error: "Неверный адрес запроса" });
  } else if (error instanceof Error && "status" in error && error.status === 400) {
    res.status(400).json({ error: "Неверный формат JSON" });
  } else if (error instanceof Error && "status" in error && error.status === 413) {
    res.status(413).json({ error: "Слишком большое тело запроса" });
  } else {
    console.error(error);
    res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
}
