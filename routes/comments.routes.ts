import { Router } from "express";
import { readId } from "../controllers/params.ts";
import * as comments from "../controllers/comments.controller.ts";
import { validateNewComment, validateCommentChanges } from "../middleware/comments.validation.ts";

export const commentsRouter = Router();

commentsRouter.param("postId", readId);
commentsRouter.param("id", readId);

commentsRouter.get("/posts/:postId/comments", comments.getComments);
commentsRouter.post("/posts/:postId/comments", validateNewComment, comments.createComment);
commentsRouter.patch("/comments/:id", validateCommentChanges, comments.updateComment);
commentsRouter.delete("/comments/:id", comments.deleteComment);
