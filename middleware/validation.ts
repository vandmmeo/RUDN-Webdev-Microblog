import { ValidationError } from "../types/errors.ts";

export function readBody(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ValidationError("В теле запроса нужен объект JSON");
  }
  return value as Record<string, unknown>;
}

export function readText(value: unknown, name: string, maxLength?: number) {
  if (typeof value !== "string" || !value.trim() || value.includes("\0")) {
    throw new ValidationError(`Поле ${name} должно быть непустой строкой`);
  }

  const text = value.trim();
  if (maxLength !== undefined && [...text].length > maxLength) {
    throw new ValidationError(`Поле ${name} не должно быть длиннее ${maxLength} символов`);
  }
  return text;
}

export function readAuthorId(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) {
    throw new ValidationError("authorId должен быть целым положительным числом");
  }
  return value;
}
