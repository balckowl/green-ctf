import { relations, sql } from "drizzle-orm";
import { check, index, integer, sqliteTable, text, unique } from "drizzle-orm/sqlite-core";
import { user } from "./auth-schema";
import { TAG_LABELS, TAG_SLUGS } from "./constant";

export const author = sqliteTable("author", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  image: text("image").notNull()
});

export const tag = sqliteTable("tag", {
  id: text("id", { enum: TAG_SLUGS }).primaryKey(),
  label: text("label", { enum: TAG_LABELS }).notNull(),
},
  (t) => [
    check(
      "tag_id_enum_check",
      sql`${t.id} in ('misc','osint','web','crypto','forensics','stego','reverse-engineering','pwn')`,
    ),
  ],

)

export const problem = sqliteTable("problem", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  flag: text("flag").notNull(),
  points: integer("points").notNull(),
  writeupUrl: text("writeup_url"),
  authorId: integer("author_id")
    .notNull()
    .references(() => author.id, { onDelete: "restrict" }),
  tagId: text("tag_id")
    .notNull()
    .references(() => tag.id, { onDelete: "restrict" }),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
}, (t) => [
  index("idx_problems_tag").on(t.tagId),
  index("idx_problems_author").on(t.authorId),
])

export const solvedProblem = sqliteTable("solved_problem", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),

  problemId: text("problem_id")
    .notNull()
    .references(() => problem.id, { onDelete: "cascade" }),

  solvedAt: integer("solved_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
}, (t) => [
  unique("uniq_user_problem").on(t.userId, t.problemId),
  index("idx_solved_user").on(t.userId),
  index("idx_solved_problem").on(t.problemId),
])

export const tagRelations = relations(tag, ({ many }) => ({
  problems: many(problem),
}));

export const authorRelations = relations(author, ({ many }) => ({
  problems: many(problem),
}));

export const problemRelations = relations(problem, ({ one, many }) => ({
  author: one(author, {
    fields: [problem.authorId],
    references: [author.id],
  }),
  tag: one(tag, {
    fields: [problem.tagId],
    references: [tag.id],
  }),
  solvedProblems: many(solvedProblem),
}));

export const solvedProblemRelations = relations(solvedProblem, ({ one }) => ({
  problem: one(problem, {
    fields: [solvedProblem.problemId],
    references: [problem.id],
  }),
  user: one(user, {
    fields: [solvedProblem.userId],
    references: [user.id],
  }),
}),
);
