import * as v from "valibot"

export const ProblemIdSchema = v.object({
  problemId: v.string()
})

export const FlagSchema = v.object({
  flag: v.pipe(
    v.string(),
    v.regex(
      /^flag\{.+\}$/,
      'flag{...} の形式で入力してください（例: flag{hello})',
    ),
  ),
});
