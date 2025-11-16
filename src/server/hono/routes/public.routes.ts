import { env } from "@/env";
import { author, problem, tag } from "@/server/db/app-schema";
import { Env } from "@/server/types";
import { createHmac, timingSafeEqual } from "crypto";
import { eq } from "drizzle-orm";
import { Hono } from "hono";

export const publicRoutes = new Hono<Env>().get("/tags", async (c) => {
  const tags = await c.var.db.query.tag.findMany()
  return c.json(tags, 200)
}).post("/microcms-sync", async (c) => {
  const rawBody = await c.req.text()

  const db = c.var.db;
  const secret = env.MICROCMS_WEBHOOK_SECRET;

  const signatureHeader = c.req.header("X-MICROCMS-Signature")

  if (!signatureHeader) {
    return c.json({ message: "Missing signature" }, 401);
  }

  const expected = createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const isValid = timingSafeEqual(
    Buffer.from(signatureHeader),
    Buffer.from(expected),
  );

  if (!isValid) {
    return c.json({ message: "Invalid signature" }, 401);
  }

  const data = JSON.parse(rawBody);

  const {
    event,
    contents: {
      new: {
        publishValue: {
          id: problemId,
          title,
          content,
          flag,
          points,
          writeup_url,
          author: authorData,
          tag: tagData,
        },
      },
    },
  } = data;

  if (event === "delete") {
    await db.delete(problem).where(eq(problem.id, problemId));
    return c.json({ message: "削除に成功しました。" }, 200);
  } else {
    await db.transaction(async (tx) => {
      await tx
        .insert(tag)
        .values({
          id: tagData.id,
          label: tagData.label,
        })
        .onConflictDoUpdate({
          target: tag.id,
          set: { label: tagData.label },
        });

      await tx
        .insert(author)
        .values({
          id: authorData.id,
          name: authorData.name,
          image: authorData.image.url,
        })
        .onConflictDoUpdate({
          target: author.id,
          set: {
            id: authorData.id,
            name: authorData.name,
            image: authorData.image.url,
          },
        });

      await tx
        .insert(problem)
        .values({
          id: problemId,
          title,
          content,
          flag,
          points,
          writeupUrl: writeup_url ?? null,
          authorId: authorData.id,
          tagId: tagData.id,
        })
        .onConflictDoUpdate({
          target: problem.id,
          set: {
            title,
            content,
            flag,
            points,
            writeupUrl: writeup_url ?? null,
            authorId: authorData.id,
            tagId: tagData.id,
          },
        });
    });
  }

  return c.json({ message: "更新に成功しました。" }, 200)
})
