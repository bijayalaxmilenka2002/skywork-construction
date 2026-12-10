import { useEffect, useState } from "react";

/**
 * Hydrate static catalog data immediately on first render, then sync with live API overrides
 * created/edited in the Owner Portal.
 */
export function useLiveBlogPosts(initialPosts) {
  const [posts, setPosts] = useState(initialPosts);

  useEffect(() => {
    let active = true;
    fetch("/api/blog")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return posts;
}

export function useLiveGalleryGroups(initialGroups) {
  const [groups, setGroups] = useState(initialGroups);

  useEffect(() => {
    let active = true;
    fetch("/api/gallery")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.groups) && data.groups.length > 0) {
          setGroups(data.groups);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return groups;
}
