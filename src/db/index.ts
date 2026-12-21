import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

let poolInstance: Pool | undefined = globalForDb.__arenaNextJsPostgresqlPool;
let dbInstance: NodePgDatabase | undefined;

function getPool(): Pool {
  if (poolInstance) {
    return poolInstance;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }

  // Supabase requires TLS. Accept the pooler's certificate chain without pinning a CA file.
  const isSupabase = /\.supabase\.(co|com)(:|[/?]|$)/i.test(databaseUrl);

  poolInstance = new Pool({
    connectionString: databaseUrl,
    ...(isSupabase ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__arenaNextJsPostgresqlPool = poolInstance;
  }

  return poolInstance;
}

function getDb(): NodePgDatabase {
  if (!dbInstance) {
    dbInstance = drizzle(getPool());
  }
  return dbInstance;
}

function createLazyProxy<T extends object>(getInstance: () => T): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const instance = getInstance();
      const value = Reflect.get(instance, prop, instance);
      return typeof value === "function" ? value.bind(instance) : value;
    },
  });
}

export const pool = createLazyProxy(getPool);

export const db = createLazyProxy(getDb);
