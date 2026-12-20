import express from "express";
import { pool } from "./db/pool.ts";
import { handleError, unknownRoute } from "./middleware/errors.ts";
import { commentsRouter } from "./routes/comments.routes.ts";
import { postsRouter } from "./routes/posts.routes.ts";
import { usersRouter } from "./routes/users.routes.ts";

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(express.json());
app.use("/users", usersRouter);
app.use("/posts", postsRouter);
app.use(commentsRouter);

app.use(unknownRoute);
app.use(handleError);

pool.on("error", (error) => console.error("Ошибка подключения к базе", error));

app.listen(port, () => {
  console.log(`Сервер запущен на порту ${port}`);
});
