import {
  buildSessionCookie,
  createSessionToken,
  getExpectedUsername,
  isOwnerAuthConfigured,
  verifyOwnerCredentials,
} from "@/lib/ownerAuth";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!isOwnerAuthConfigured()) {
    return res.status(503).json({
      error:
        "Owner authentication is not configured. Set OWNER_PORTAL_PASSWORD in your environment variables.",
    });
  }

  const { username, password } = req.body || {};
  const expectedUser = getExpectedUsername();
  const effectiveUser = String(username || expectedUser).trim();

  if (!verifyOwnerCredentials(effectiveUser, password)) {
    return res.status(401).json({ error: "Invalid owner credentials." });
  }

  const token = createSessionToken(expectedUser);
  res.setHeader("Set-Cookie", buildSessionCookie(token, req));
  return res.status(200).json({ ok: true, username: expectedUser });
}
