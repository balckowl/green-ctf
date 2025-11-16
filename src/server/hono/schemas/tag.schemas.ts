import { TAG_LABELS, TAG_SLUGS } from "@/server/db/constant";
import * as v from "valibot"

export const tagSlugSchema = v.picklist(
  TAG_SLUGS,
  "category が不正です",
);

export const tagSlugParamSchema = v.object({
  tagSlug: tagSlugSchema,
});

export const tagIdSchema = v.object({
  tagId: v.string()
})

export type TagSlug = v.InferInput<typeof tagSlugSchema>;
export type TagLabel = (typeof TAG_LABELS)[number];
