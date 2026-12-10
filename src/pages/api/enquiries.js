import crypto from "crypto";
import { addEnquiry } from "@/lib/portalStore";
import { validateIndianPhone } from "@/utils/validation";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { fullName, phone, topic, query, source, website } = req.body || {};

  // Silent discard for bots filling honeypot field
  if (website) {
    return res.status(200).json({ ok: true });
  }

  const cleanName = String(fullName || "").trim();
  const cleanPhone = String(phone || "").trim();
  const cleanTopic = String(topic || "General Enquiry").trim();
  const cleanQuery = String(query || "").trim();
  const cleanSource = String(source || "website").trim();

  if (!cleanName || cleanName.length > 120) {
    return res.status(400).json({ error: "Please enter your full name." });
  }
  if (!validateIndianPhone(cleanPhone)) {
    return res.status(400).json({ error: "Please enter a valid 10-digit Indian mobile number (+91)." });
  }
  if (cleanQuery.length > 1500) {
    return res.status(400).json({ error: "Query is too long (maximum 1500 characters)." });
  }

  try {
    const record = await addEnquiry({
      id: `enq_${crypto.randomUUID()}`,
      fullName: cleanName,
      phone: cleanPhone,
      topic: cleanTopic,
      query: cleanQuery,
      source: cleanSource,
      status: "new",
      ownerNotes: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return res.status(201).json({ ok: true, id: record.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to save enquiry." });
  }
}
