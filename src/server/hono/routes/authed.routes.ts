import { AuthedEnv } from "@/server/types";
import { authRequired } from "../middleware/authRequired";
import { Hono } from "hono";
import { sValidator } from "@hono/standard-validator";
import { tagIdSchema, tagSlugParamSchema, tagSlugSchema } from "../schemas/tag.schemas";
import { problem, solvedProblem, tag } from "@/server/db/app-schema";
import { and, eq } from "drizzle-orm";
import { FlagSchema, ProblemIdSchema } from "../schemas/problem.schemas";

export const authedRoutes = new Hono<AuthedEnv>()
  .use("*", authRequired())
  .get(
    "/problems/:problemId",
    sValidator("param", ProblemIdSchema),
    async (c) => {
      const { problemId } = c.req.valid("param");
      const db = c.var.db;

      const row = await db.query.problem.findFirst({
        where: eq(problem.id, problemId),
        with: {
          author: true,
          tag: true
        }
      });

      if (!row) {
        return c.json({ message: "問題がありません。" }, 404);
      }

      const solvedRow = await db.query.solvedProblem.findFirst({
        where: and(
          eq(solvedProblem.problemId, problemId),
          eq(solvedProblem.userId, c.var.session.user.id),
        ),
      });

      return c.json(
        {
          ...row,
          solved: Boolean(solvedRow),
        },
        200,
      );
    },
  ).post(
    "/problems/:problemId/submit",
    sValidator("param", ProblemIdSchema),
    sValidator("json", FlagSchema),
    async (c) => {
      const { problemId } = c.req.valid("param")
      const { flag } = c.req.valid("json")

      const [p] = await c.var.db
        .select()
        .from(problem)
        .where(eq(problem.id, problemId));

      if (!p) {
        return c.json(
          { ok: false, message: "Problem not found" },
          404,
        );
      }

      const isCorrect = flag === p.flag;

      if (isCorrect) {
        await c.var.db
          .insert(solvedProblem)
          .values({
            userId: c.var.session.user.id,
            problemId,
          })
          .onConflictDoNothing({
            target: [solvedProblem.userId, solvedProblem.problemId],
          });
      }

      return c.json({
        correct: isCorrect,
      }, 200);
    },
  ).get(
    "/tags/:tagId/problems",
    sValidator("param", tagIdSchema),
    async (c) => {
      const { tagId } = c.req.valid("param");
      const db = c.var.db;

      const rows = await db
        .select({
          id: problem.id,
          title: problem.title,
          points: problem.points,
          tagId: problem.tagId,
          // solved 判定用
          solvedProblemId: solvedProblem.id,
        })
        .from(problem)
        .leftJoin(
          solvedProblem,
          and(
            eq(problem.id, solvedProblem.problemId),
            eq(solvedProblem.userId, c.var.session.user.id),
          ),
        )
        .where(eq(problem.tagId, tagId));

      const data = rows.map((row) => ({
        id: row.id,
        title: row.title,
        points: row.points,
        tagId: row.tagId,
        solved: row.solvedProblemId != null,
      }));

      return c.json(data, 200);
    },
  )
