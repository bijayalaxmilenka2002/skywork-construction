import {
  buildSessionCookie,
  checkOwnerCredentials,
  createSessionToken,
  getExpectedUsername,
  isOwnerAuthConfigured,
} from "@/lib/ownerAuth";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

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

  const { userOk, passOk } = checkOwnerCredentials(effectiveUser, password);
  if (!userOk) {
    return res.status(401).json({
      error:
        "Owner Username does not match OWNER_PORTAL_USERNAME in Vercel (remember to Redeploy after editing Environment Variables).",
    });
  }
  if (!passOk) {
    return res.status(401).json({
      error:
        "Incorrect Owner Password for OWNER_PORTAL_PASSWORD in Vercel (remember to Redeploy after editing Environment Variables).",
    });
  }

  const token = createSessionToken(expectedUser);
  res.setHeader("Set-Cookie", buildSessionCookie(token, req));
  return res.status(200).json({ ok: true, username: expectedUser });
}
