import { Router } from "express";
import { readId } from "../controllers/params.ts";
import * as users from "../controllers/users.controller.ts";
import { validateNewUser, validateUserChanges } from "../middleware/users.validation.ts";

export const usersRouter = Router();

usersRouter.param("id", readId);
usersRouter.get("/", users.getUsers);
usersRouter.get("/:id", users.getUser);
usersRouter.post("/", validateNewUser, users.createUser);
usersRouter.patch("/:id", validateUserChanges, users.updateUser);
usersRouter.delete("/:id", users.deleteUser);
