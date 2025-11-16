import { createEnv } from "valibot-env/nextjs";
import * as v from "valibot";

export const env = createEnv({
  schema: {
    public: {
      NEXT_PUBLIC_APP_URL: v.pipe(v.string(), v.url()),
    },
    private: {
      TURSO_CONNECTION_URL: v.pipe(v.string(), v.url()),
      TURSO_AUTH_TOKEN: v.pipe(v.string()),
      BETTER_AUTH_URL: v.pipe(v.string(), v.url()),
      GOOGLE_CLIENT_ID: v.string(),
      GOOGLE_CLIENT_SECRET: v.string(),
      MICROCMS_WEBHOOK_SECRET: v.string()
    },
  },
  values: {
    TURSO_CONNECTION_URL: process.env.TURSO_CONNECTION_URL,
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    MICROCMS_WEBHOOK_SECRET: process.env.MICROCMS_WEBHOOK_SECRET
  },
});
