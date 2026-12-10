import crypto from "crypto";

export const SESSION_COOKIE_NAME = "skywork_owner_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

const DEFAULT_OWNER_USERNAME = "owner";
const DEFAULT_OWNER_PASSWORD = "krishna";

function cleanEnvValue(val) {
  return String(val || "")
    .trim()
    .replace(/^["'](.*)["']$/, "$1")
    .trim();
}

function getExpectedPassword() {
  return DEFAULT_OWNER_PASSWORD;
}

export function getExpectedUsername() {
  return DEFAULT_OWNER_USERNAME;
}

function getSigningSecret() {
  const custom = cleanEnvValue(process.env.OWNER_SESSION_SECRET);
  if (custom) return custom;
  const pass = getExpectedPassword();
  return pass
    ? crypto.createHash("sha256").update(`skywork-owner:${pass}`).digest("hex")
    : "";
}

export function isOwnerAuthConfigured() {
  return Boolean(getExpectedPassword());
}

export function verifyOwnerCredentials(username, password) {
  const { userOk, passOk } = checkOwnerCredentials(username, password);
  return userOk && passOk;
}

export function checkOwnerCredentials(username, password) {
  const expectedPass = getExpectedPassword();
  const expectedUser = getExpectedUsername();
  if (!expectedPass || !password) return { userOk: false, passOk: false };

  const cleanInputPass = cleanEnvValue(password);
  const userOk = safeEqualString(
    cleanEnvValue(username || expectedUser).toLowerCase(),
    expectedUser.toLowerCase()
  );
  const passOk = safeEqualString(cleanInputPass, expectedPass);
  return { userOk, passOk };
}

function safeEqualString(a, b) {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createSessionToken(username) {
  const secret = getSigningSecret();
  if (!secret) return "";
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  const secret = getSigningSecret();
  if (!secret || !token || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;

  const expectedSig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  if (!safeEqualString(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed?.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return { username: parsed.u || getExpectedUsername() };
  } catch {
    return null;
  }
}

export function verifyOwnerRequest(req) {
  if (!isOwnerAuthConfigured()) return null;
  const rawCookie = req?.headers?.cookie || "";
  const match = rawCookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${SESSION_COOKIE_NAME}=`));
  if (!match) return null;
  const token = decodeURIComponent(match.slice(SESSION_COOKIE_NAME.length + 1));
  return verifySessionToken(token);
}

function isHttpsRequest(req) {
  const proto = String(req?.headers?.["x-forwarded-proto"] || "").toLowerCase();
  return proto === "https" || Boolean(req?.socket?.encrypted);
}

export function buildSessionCookie(token, req) {
  const secure = isHttpsRequest(req) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(
    token
  )}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function buildClearSessionCookie(req) {
  const secure = isHttpsRequest(req) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}
