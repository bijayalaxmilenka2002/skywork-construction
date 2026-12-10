import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { verifyOwnerRequest } from "@/lib/ownerAuth";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "6mb",
    },
  },
};

const EXT_MAP = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const session = verifyOwnerRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Owner sign-in required." });
  }

  const { dataUrl } = req.body || {};
  const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(
    String(dataUrl || "")
  );
  if (!match) {
    return res.status(400).json({ error: "Only JPG, PNG, or WEBP image uploads are supported." });
  }

  const [, mime, base64] = match;
  const ext = EXT_MAP[mime] || "webp";
  const buffer = Buffer.from(base64, "base64");
  if (buffer.length > 4 * 1024 * 1024) {
    return res.status(400).json({ error: "Image file must be under 4 MB." });
  }

  try {
    const filename = `owner-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, filename), buffer);
    return res.status(201).json({ ok: true, url: `/uploads/${filename}` });
  } catch {
    // On read-only serverless filesystems without Blob storage, return the validated data URL
    return res.status(200).json({ ok: true, url: dataUrl });
  }
}
