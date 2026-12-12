import fs from "fs/promises";
import path from "path";
import { BLOG_POSTS } from "@/data/blogData";
import { GALLERY_PROJECT_GROUPS } from "@/data/gallery";
import { getMongoDb, getMongoUri } from "@/lib/mongoClient";

const STORE_KEYS = {
  enquiries: "skywork:portal:enquiries",
  blog: "skywork:portal:blog_posts",
  gallery: "skywork:portal:gallery_groups",
};

const LOCAL_FILE = path.join(process.cwd(), "data", "portal-store.json");
const TMP_FILE = path.join("/tmp", "skywork-portal-store.json");

function getMemoryStore() {
  if (!globalThis.__skyworkPortalMemory) {
    globalThis.__skyworkPortalMemory = {};
  }
  return globalThis.__skyworkPortalMemory;
}

function getKvConfig() {
  const directPairs = [
    ["KV_REST_API_URL", "KV_REST_API_TOKEN"],
    ["UPSTASH_REDIS_REST_URL", "UPSTASH_REDIS_REST_TOKEN"],
  ];

  for (const [urlKey, tokenKey] of directPairs) {
    const url = String(process.env[urlKey] || "").trim();
    const token = String(process.env[tokenKey] || "").trim();
    if (url && token) {
      return { url: url.replace(/\/$/, ""), token };
    }
  }

  // Support any custom Vercel Storage REST prefix (e.g. *_KV_REST_API_URL, *_REST_API_URL)
  const urlEnvKey = Object.keys(process.env).find(
    (k) =>
      k.endsWith("_REST_API_URL") &&
      String(process.env[k] || "").trim().startsWith("http")
  );
  if (urlEnvKey) {
    const tokenEnvKey = urlEnvKey.replace(/_URL$/, "_TOKEN");
    const url = String(process.env[urlEnvKey] || "").trim();
    const token = String(process.env[tokenEnvKey] || "").trim();
    if (url && token) {
      return { url: url.replace(/\/$/, ""), token };
    }
  }

  return null;
}

export async function getStorageMode() {
  if (getMongoUri()) return "mongodb";
  if (getKvConfig()) return "cloud-kv";
  if (process.env.VERCEL) return "ephemeral-tmp";
  return "local-file";
}

async function kvGet(key) {
  const cfg = getKvConfig();
  if (!cfg) return undefined;
  const res = await fetch(`${cfg.url}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${cfg.token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV read failed (${res.status})`);
  const json = await res.json();
  if (json.result === null || json.result === undefined) return null;
  let parsed = typeof json.result === "string" ? JSON.parse(json.result) : json.result;
  if (typeof parsed === "string") {
    parsed = JSON.parse(parsed);
  }
  return parsed;
}

async function kvSet(key, value) {
  const cfg = getKvConfig();
  if (!cfg) return;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", key, JSON.stringify(value)]),
  });
  if (!res.ok) throw new Error(`KV write failed (${res.status})`);
}

async function readLocalStore() {
  const mem = getMemoryStore();
  for (const target of [LOCAL_FILE, TMP_FILE]) {
    try {
      const raw = await fs.readFile(target, "utf8");
      const parsed = JSON.parse(raw);
      Object.assign(mem, parsed);
      return parsed;
    } catch {
      // try next store location
    }
  }
  return mem;
}

async function writeLocalStore(data) {
  const mem = getMemoryStore();
  Object.assign(mem, data);
  const payload = JSON.stringify(data, null, 2);
  try {
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, payload, "utf8");
  } catch {
    try {
      await fs.writeFile(TMP_FILE, payload, "utf8");
    } catch {
      // ignore read-only /tmp errors, memory store already updated
    }
  }
}

async function readCollection(name, fallback) {
  const kvKey = STORE_KEYS[name];
  if (getKvConfig()) {
    const val = await kvGet(kvKey);
    return Array.isArray(val) ? val : fallback();
  }
  const db = await readLocalStore();
  return Array.isArray(db[name]) ? db[name] : fallback();
}

async function writeCollection(name, items) {
  if (getKvConfig()) {
    await kvSet(STORE_KEYS[name], items);
    return items;
  }
  const db = await readLocalStore();
  db[name] = items;
  await writeLocalStore(db);
  return items;
}

async function readMongoState(key, fallback) {
  const db = await getMongoDb();
  const doc = await db.collection("portal_state").findOne(
    { key },
    { projection: { _id: 0, items: 1 } }
  );
  return Array.isArray(doc?.items) ? doc.items : fallback();
}

async function writeMongoState(key, items) {
  const db = await getMongoDb();
  await db.collection("portal_state").updateOne(
    { key },
    { $set: { key, items, updatedAt: new Date().toISOString() } },
    { upsert: true }
  );
  return items;
}

export async function getEnquiries() {
  if (getMongoUri()) {
    const db = await getMongoDb();
    return db
      .collection("enquiries")
      .find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
  }
  return readCollection("enquiries", () => []);
}

export async function addEnquiry(entry) {
  if (getMongoUri()) {
    const db = await getMongoDb();
    await db.collection("enquiries").insertOne({ ...entry });
    return entry;
  }
  const list = await getEnquiries();
  const next = [entry, ...list];
  await writeCollection("enquiries", next);
  return entry;
}

export async function updateEnquiry(id, patch) {
  if (getMongoUri()) {
    const db = await getMongoDb();
    const res = await db.collection("enquiries").findOneAndUpdate(
      { id },
      { $set: { ...patch, updatedAt: new Date().toISOString() } },
      { returnDocument: "after", projection: { _id: 0 } }
    );
    return res?.value !== undefined ? res.value : res;
  }
  const list = await getEnquiries();
  let updatedItem = null;
  const next = list.map((item) => {
    if (item.id !== id) return item;
    updatedItem = {
      ...item,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    return updatedItem;
  });
  if (!updatedItem) return null;
  await writeCollection("enquiries", next);
  return updatedItem;
}

export async function deleteEnquiry(id) {
  if (getMongoUri()) {
    const db = await getMongoDb();
    const res = await db.collection("enquiries").deleteOne({ id });
    return res.deletedCount > 0;
  }
  const list = await getEnquiries();
  const next = list.filter((item) => item.id !== id);
  if (next.length === list.length) return false;
  await writeCollection("enquiries", next);
  return true;
}

export async function getBlogPosts() {
  if (getMongoUri()) {
    return readMongoState("blog", () => BLOG_POSTS);
  }
  return readCollection("blog", () => BLOG_POSTS);
}

export async function saveBlogPosts(posts) {
  if (getMongoUri()) {
    return writeMongoState("blog", posts);
  }
  return writeCollection("blog", posts);
}

export async function getGalleryGroups() {
  if (getMongoUri()) {
    return readMongoState("gallery", () => GALLERY_PROJECT_GROUPS);
  }
  return readCollection("gallery", () => GALLERY_PROJECT_GROUPS);
}

export async function saveGalleryGroups(groups) {
  if (getMongoUri()) {
    return writeMongoState("gallery", groups);
  }
  return writeCollection("gallery", groups);
}
