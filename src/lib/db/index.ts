import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "";

export function getDb() {
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Add your Neon connection string to .env.local (it is injected automatically on Vercel)."
    );
  }
  const sql = neon(connectionString);
  return drizzle(sql, { schema });
}

export { schema };
