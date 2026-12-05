/**
 * The video ID from a YouTube URL, or null if it isn't one.
 * Accepts youtube.com/watch?v=ID (with or without www. or m.) and youtu.be/ID;
 * extra parameters such as &t=30s or ?si=… are ignored.
 *
 * @example youtubeId("https://youtu.be/zjhbY5CMtoQ?si=abc") // "zjhbY5CMtoQ"
 * @param {string | undefined} url
 * @returns {string | null}
 */
export function youtubeId(url) {
  if (!url) return null;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^(www|m)\./, "");
  const id =
    host === "youtu.be"
      ? parsed.pathname.slice(1).split("/")[0]
      : host === "youtube.com" && parsed.pathname === "/watch"
        ? parsed.searchParams.get("v")
        : null;
  return id && /^[\w-]{11}$/.test(id) ? id : null; // YouTube IDs are 11 letters, digits, - or _
}
