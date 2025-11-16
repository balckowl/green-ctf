import { Hono } from "hono";
import { DB, db } from "../db";
import { auth } from "../auth";
import { Session, User } from "better-auth";
import { publicRoutes } from "./routes/public.routes";
import { authedRoutes } from "./routes/authed.routes";

export type Env = {
  Variables: {
    db: DB;
    session: { session: Session, user: User } | null;
  };
};

export const app = new Hono<Env>().basePath("/api/hono")

app.use("*", async (c, next) => {
  c.set("db", db);
  await next();
});

app.use("*", async (c, next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });
  c.set("session", session);
  await next();
});


export const pub = app.route("/", publicRoutes);
export const authed = app.route("/", authedRoutes)
