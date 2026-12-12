import enquiriesHandler from "@/lib/api/enquiries";
import blogHandler from "@/lib/api/blog";
import galleryHandler from "@/lib/api/gallery";
import ownerEnquiriesHandler from "@/lib/api/ownerEnquiries";
import ownerLoginHandler from "@/lib/api/ownerLogin";
import ownerLogoutHandler from "@/lib/api/ownerLogout";
import ownerSessionHandler from "@/lib/api/ownerSession";
import ownerUploadHandler from "@/lib/api/ownerUpload";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "6mb",
    },
  },
};

const ROUTE_HANDLERS = {
  enquiries: enquiriesHandler,
  blog: blogHandler,
  gallery: galleryHandler,
  "owner/enquiries": ownerEnquiriesHandler,
  "owner/login": ownerLoginHandler,
  "owner/logout": ownerLogoutHandler,
  "owner/session": ownerSessionHandler,
  "owner/upload": ownerUploadHandler,
};

/**
 * Unified catch-all API dispatcher so every `/api/*` endpoint shares the same
 * Vercel serverless instance, memory store, and `/tmp` fallback alongside cloud KV.
 */
export default async function handler(req, res) {
  const parts = Array.isArray(req.query?.slug) ? req.query.slug : [];
  const key = parts.join("/");
  const target = ROUTE_HANDLERS[key];

  if (!target) {
    return res.status(404).json({ error: "API route not found" });
  }

  return target(req, res);
}
