import { isOwnerAuthConfigured, verifyOwnerRequest } from "@/lib/ownerAuth";
import { getStorageMode } from "@/lib/portalStore";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const configured = isOwnerAuthConfigured();
  const session = verifyOwnerRequest(req);
  const storageMode = await getStorageMode();

  return res.status(200).json({
    authenticated: Boolean(session),
    configured,
    username: session?.username || null,
    storageMode,
  });
}
