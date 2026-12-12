import { verifyOwnerRequest } from "@/lib/ownerAuth";
import { getGalleryGroups, saveGalleryGroups } from "@/lib/portalStore";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method === "GET") {
    const groups = await getGalleryGroups();
    return res.status(200).json({ groups });
  }

  const session = verifyOwnerRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Owner sign-in required." });
  }

  const groups = await getGalleryGroups();

  if (req.method === "POST") {
    const { projectSlug, sectionId, title, image, desc, isPlan } = req.body || {};
    if (!title?.trim() || !image?.trim()) {
      return res.status(400).json({ error: "Title and image URL are required." });
    }

    const groupIdx = groups.findIndex((g) => g.slug === projectSlug);
    if (groupIdx === -1) return res.status(404).json({ error: "Project not found." });

    const group = groups[groupIdx];
    const secIdx = group.sections.findIndex((s) => s.id === sectionId);
    const targetSecIdx = secIdx >= 0 ? secIdx : 0;
    const targetSec = group.sections[targetSecIdx];

    const newItem = {
      id: `gal_${Date.now()}`,
      title: String(title).trim(),
      category: targetSec.category,
      section: targetSec.title,
      image: String(image).trim(),
      width: isPlan ? 1600 : 1600,
      height: isPlan ? 1133 : 900,
      project: group.name,
      projectSlug: group.slug,
      isPlan: Boolean(isPlan),
      planBg: isPlan ? (group.slug === "skywork-nilakantha" ? "#182717" : "#F7F5F0") : undefined,
      desc: String(desc || `${title} — ${group.name}`).trim(),
    };

    const next = groups.map((g, gi) => {
      if (gi !== groupIdx) return g;
      return {
        ...g,
        sections: g.sections.map((s, si) =>
          si === targetSecIdx ? { ...s, items: [newItem, ...s.items] } : s
        ),
      };
    });

    await saveGalleryGroups(next);
    return res.status(201).json({ ok: true, item: newItem, groups: next });
  }

  if (req.method === "PUT") {
    const { id, projectSlug, sectionId, title, image, desc, isPlan } = req.body || {};
    if (!id || !title?.trim() || !image?.trim()) {
      return res.status(400).json({ error: "Item id, title, and image URL are required." });
    }

    let existingItem = null;
    const stripped = groups.map((g) => ({
      ...g,
      sections: g.sections.map((s) => ({
        ...s,
        items: s.items.filter((item) => {
          if (String(item.id) === String(id)) {
            existingItem = item;
            return false;
          }
          return true;
        }),
      })),
    }));

    if (!existingItem) return res.status(404).json({ error: "Gallery item not found." });

    const destSlug = projectSlug || existingItem.projectSlug;
    const next = stripped.map((g) => {
      if (g.slug !== destSlug) return g;
      const targetIdx = Math.max(
        0,
        g.sections.findIndex((s) => s.id === sectionId || s.title === existingItem.section)
      );
      return {
        ...g,
        sections: g.sections.map((s, idx) => {
          if (idx !== targetIdx) return s;
          const updatedItem = {
            ...existingItem,
            title: String(title).trim(),
            image: String(image).trim(),
            desc: String(desc ?? existingItem.desc).trim(),
            isPlan: isPlan !== undefined ? Boolean(isPlan) : Boolean(existingItem.isPlan),
            category: s.category,
            section: s.title,
            project: g.name,
            projectSlug: g.slug,
            planBg:
              (isPlan !== undefined ? isPlan : existingItem.isPlan)
                ? g.slug === "skywork-nilakantha"
                  ? "#182717"
                  : "#F7F5F0"
                : undefined,
          };
          return { ...s, items: [updatedItem, ...s.items] };
        }),
      };
    });

    await saveGalleryGroups(next);
    return res.status(200).json({ ok: true, groups: next });
  }

  if (req.method === "DELETE") {
    const id = String(req.query?.id || req.body?.id || "").trim();
    if (!id) return res.status(400).json({ error: "Missing gallery item id." });

    let found = false;
    const next = groups.map((g) => ({
      ...g,
      sections: g.sections.map((s) => ({
        ...s,
        items: s.items.filter((item) => {
          if (String(item.id) === id) {
            found = true;
            return false;
          }
          return true;
        }),
      })),
    }));

    if (!found) return res.status(404).json({ error: "Gallery item not found." });
    await saveGalleryGroups(next);
    return res.status(200).json({ ok: true, groups: next });
  }

  res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
  return res.status(405).json({ error: "Method not allowed" });
}
