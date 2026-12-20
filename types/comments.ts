import type { Author } from "./users.ts";

export type Comment = {
  id: number;
  postId: number;
  body: string;
  author: Author;
  createdAt: string;
};

export type NewComment = {
  body: string;
  authorId: number;
};

export type CommentChanges = Pick<Comment, "body">;
