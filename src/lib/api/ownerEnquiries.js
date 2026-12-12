import { verifyOwnerRequest } from "@/lib/ownerAuth";
import { deleteEnquiry, getEnquiries, updateEnquiry } from "@/lib/portalStore";

const VALID_STATUSES = new Set(["new", "contacted", "scheduled", "closed"]);

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const session = verifyOwnerRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Owner sign-in required." });
  }

  if (req.method === "GET") {
    const enquiries = await getEnquiries();
    return res.status(200).json({ enquiries });
  }

  if (req.method === "PATCH") {
    const { id, status, ownerNotes } = req.body || {};
    if (!id) return res.status(400).json({ error: "Missing enquiry id." });

    const patch = {};
    if (status !== undefined) {
      if (!VALID_STATUSES.has(status)) {
        return res.status(400).json({ error: "Invalid status value." });
      }
      patch.status = status;
    }
    if (ownerNotes !== undefined) {
      patch.ownerNotes = String(ownerNotes).slice(0, 1000);
    }

    const updated = await updateEnquiry(id, patch);
    if (!updated) return res.status(404).json({ error: "Enquiry not found." });
    return res.status(200).json({ ok: true, enquiry: updated });
  }

  if (req.method === "DELETE") {
    const id = req.query?.id || req.body?.id;
    if (!id) return res.status(400).json({ error: "Missing enquiry id." });
    const removed = await deleteEnquiry(id);
    if (!removed) return res.status(404).json({ error: "Enquiry not found." });
    return res.status(200).json({ ok: true });
  }

  res.setHeader("Allow", ["GET", "PATCH", "DELETE"]);
  return res.status(405).json({ error: "Method not allowed" });
}
