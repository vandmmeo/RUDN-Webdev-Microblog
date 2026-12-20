import * as users from "../repositories/users.repository.ts";
import { NotFoundError } from "../types/errors.ts";
import type { NewUser, UserChanges } from "../types/users.ts";

export function getUsers() {
  return users.findAll();
}

export async function getUser(id: number) {
  const user = await users.findById(id);
  if (!user) {
    throw new NotFoundError("Пользователь не найден");
  }
  return user;
}

export function createUser(data: NewUser) {
  return users.create(data);
}

export async function updateUser(id: number, changes: UserChanges) {
  const user = await users.update(id, changes);
  if (!user) {
    throw new NotFoundError("Пользователь не найден");
  }
  return user;
}

export async function deleteUser(id: number) {
  const deleted = await users.remove(id);
  if (!deleted) {
    throw new NotFoundError("Пользователь не найден");
  }
}
