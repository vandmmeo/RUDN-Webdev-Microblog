import { Router } from "express";
import { readId } from "../controllers/params.ts";
import * as posts from "../controllers/posts.controller.ts";
import { validateNewPost, validatePostChanges } from "../middleware/posts.validation.ts";

export const postsRouter = Router();

postsRouter.param("id", readId);
postsRouter.get("/", posts.getPosts);
postsRouter.get("/:id", posts.getPost);
postsRouter.post("/", validateNewPost, posts.createPost);
postsRouter.patch("/:id", validatePostChanges, posts.updatePost);
postsRouter.delete("/:id", posts.deletePost);
