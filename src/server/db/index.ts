import { env } from '@/env';
import { drizzle } from 'drizzle-orm/libsql/web';
import * as appSchema from "./app-schema";
import * as authSchema from "./auth-schema";

export const schema = {
  ...appSchema,
  ...authSchema,
};

export const db = drizzle({
  connection: {
    url: env.TURSO_CONNECTION_URL,
    authToken: env.TURSO_AUTH_TOKEN,
  }, schema
});

export type DB = typeof db
