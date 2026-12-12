import { MongoClient } from "mongodb";

function cleanEnv(val) {
  return String(val || "")
    .trim()
    .replace(/^["'](.*)["']$/, "$1")
    .trim();
}

export function getMongoUri() {
  const directKeys = ["MONGODB_URI", "MONGO_URI", "MONGODB_URL", "MONGO_URL"];
  for (const key of directKeys) {
    const val = cleanEnv(process.env[key]);
    if (val.startsWith("mongodb")) return val;
  }

  const prefixedKey = Object.keys(process.env).find(
    (k) =>
      (k.endsWith("_MONGODB_URI") || k.endsWith("_MONGO_URI") || k.endsWith("_MONGODB_URL")) &&
      cleanEnv(process.env[k]).startsWith("mongodb")
  );
  return prefixedKey ? cleanEnv(process.env[prefixedKey]) : "";
}

export async function getMongoDb() {
  const uri = getMongoUri();
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set.");
  }

  if (!globalThis.__skyworkMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 6000,
    });
    globalThis.__skyworkMongoClientPromise = client.connect().catch((err) => {
      globalThis.__skyworkMongoClientPromise = null;
      throw err;
    });
  }

  const client = await globalThis.__skyworkMongoClientPromise;
  const dbName = cleanEnv(process.env.MONGODB_DB) || "skywork_construction";
  return client.db(dbName);
}
