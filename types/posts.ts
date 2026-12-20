import type { Author } from "./users.ts";

export type Post = {
  id: number;
  title: string;
  body: string;
  author: Author;
  commentsCount: number;
  createdAt: string;
};

export type NewPost = {
  title: string;
  body: string;
  authorId: number;
};

export type PostChanges = Partial<Pick<Post, "title" | "body">>;

export type PostFilters = {
  authorId?: number;
  q: string;
  sort: "new" | "old" | "title";
  limit: number;
  page: number;
};
