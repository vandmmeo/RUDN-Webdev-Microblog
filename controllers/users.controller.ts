import type { Request, Response } from "express";
import * as users from "../services/users.service.ts";
import type { BodyRequest, IdResponse } from "../types/http.ts";
import type { NewUser, UserChanges } from "../types/users.ts";

export async function getUsers(req: Request, res: Response) {
  res.json(await users.getUsers());
}

export async function getUser(req: Request, res: IdResponse) {
  res.json(await users.getUser(res.locals.id));
}

export async function createUser(req: BodyRequest<NewUser>, res: Response) {
  const user = await users.createUser(req.body);
  res.status(201).json(user);
}

export async function updateUser(req: BodyRequest<UserChanges>, res: IdResponse) {
  res.json(await users.updateUser(res.locals.id, req.body));
}

export async function deleteUser(req: Request, res: IdResponse) {
  await users.deleteUser(res.locals.id);
  res.status(204).end();
}
