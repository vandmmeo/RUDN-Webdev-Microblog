import type { Request, Response } from "express";

export type BodyRequest<T> = Request<Record<string, string>, unknown, T>;
export type IdResponse = Response<unknown, { id: number }>;
