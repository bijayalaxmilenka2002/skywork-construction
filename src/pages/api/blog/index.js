import { verifyOwnerRequest } from "@/lib/ownerAuth";
import { getBlogPosts, saveBlogPosts } from "@/lib/portalStore";

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeSections(sections) {
  if (!Array.isArray(sections) || sections.length === 0) return [];
  return sections
    .map((sec) => ({
      heading: String(sec?.heading || "").trim(),
      paragraphs: Array.isArray(sec?.paragraphs)
        ? sec.paragraphs.map((p) => String(p || "").trim()).filter(Boolean)
        : String(sec?.paragraphs || "")
            .split("\n\n")
            .map((p) => p.trim())
            .filter(Boolean),
    }))
    .filter((sec) => sec.heading || sec.paragraphs.length > 0);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method === "GET") {
    const posts = await getBlogPosts();
    return res.status(200).json({ posts });
  }

  const session = verifyOwnerRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Owner sign-in required." });
  }

  const posts = await getBlogPosts();

  if (req.method === "POST") {
    const body = req.body || {};
    const title = String(body.title || "").trim();
    if (!title) return res.status(400).json({ error: "Article title is required." });

    const rawSlug = slugify(body.slug || title) || `post-${Date.now()}`;
    const slug = posts.some((p) => p.slug === rawSlug) ? `${rawSlug}-${Date.now()}` : rawSlug;
    const category = String(body.category || "Home Buying").trim();
    const sections = normalizeSections(body.sections);

    const created = {
      slug,
      featured: Boolean(body.featured),
      category,
      topics: Array.isArray(body.topics) && body.topics.length ? body.topics : [category],
      title,
      excerpt: String(body.excerpt || "").trim(),
      intro: String(body.intro || body.excerpt || "").trim(),
      publishedDate: String(body.publishedDate || "Updated Live").trim(),
      readingTime: String(body.readingTime || "4 min read").trim(),
      image: String(body.image || "/images/optimized/contemporary-duplex.webp").trim(),
      imageWidth: Number(body.imageWidth) || 1600,
      imageHeight: Number(body.imageHeight) || 900,
      alt: String(body.alt || title).trim(),
      supportingImage: String(body.supportingImage || "/images/optimized/sky-greens.webp").trim(),
      supportingAlt: String(body.supportingAlt || title).trim(),
      supportingCaption: String(body.supportingCaption || "").trim(),
      keywords: String(body.keywords || `${title}, Sky Work Construction Bhubaneswar`).trim(),
      sections:
        sections.length > 0
          ? sections
          : [{ heading: "Overview", paragraphs: [String(body.intro || body.excerpt || title)] }],
    };

    const next = created.featured
      ? [created, ...posts.map((p) => ({ ...p, featured: false }))]
      : [created, ...posts];
    await saveBlogPosts(next);
    return res.status(201).json({ ok: true, post: created, posts: next });
  }

  if (req.method === "PUT") {
    const body = req.body || {};
    const targetSlug = String(body.originalSlug || body.slug || "").trim();
    const existing = posts.find((p) => p.slug === targetSlug);
    if (!existing) return res.status(404).json({ error: "Blog post not found." });

    const title = String(body.title ?? existing.title).trim();
    if (!title) return res.status(400).json({ error: "Article title is required." });

    const updated = {
      ...existing,
      title,
      category: String(body.category ?? existing.category).trim(),
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
      excerpt: String(body.excerpt ?? existing.excerpt).trim(),
      intro: String(body.intro ?? existing.intro).trim(),
      publishedDate: String(body.publishedDate ?? existing.publishedDate).trim(),
      readingTime: String(body.readingTime ?? existing.readingTime).trim(),
      image: String(body.image ?? existing.image).trim(),
      alt: String(body.alt ?? title).trim(),
      supportingImage: String(body.supportingImage ?? existing.supportingImage).trim(),
      supportingCaption: String(body.supportingCaption ?? existing.supportingCaption).trim(),
      sections: body.sections ? normalizeSections(body.sections) : existing.sections,
    };

    const next = posts.map((p) => {
      if (p.slug === targetSlug) return updated;
      return updated.featured ? { ...p, featured: false } : p;
    });
    await saveBlogPosts(next);
    return res.status(200).json({ ok: true, post: updated, posts: next });
  }

  if (req.method === "DELETE") {
    const slug = String(req.query?.slug || req.body?.slug || "").trim();
    if (!slug) return res.status(400).json({ error: "Missing post slug." });
    const next = posts.filter((p) => p.slug !== slug);
    if (next.length === posts.length) return res.status(404).json({ error: "Blog post not found." });
    await saveBlogPosts(next);
    return res.status(200).json({ ok: true, posts: next });
  }

  res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
  return res.status(405).json({ error: "Method not allowed" });
}
