import { BaseURL } from "./fetchEM";

const getJSON = async (path) => {
  const res = await fetch(`${BaseURL}/index.php/wp-json${path}`);
  if (!res.ok) throw Object.assign(new Error(`${path} responded ${res.status}`), { status: res.status });
  return res.json();
};

const decode = (html) =>
  new DOMParser().parseFromString(html, "text/html").body.textContent.trim();

// Older articles were titled in capitals.
const readable = (title) => {
  if (title !== title.toUpperCase()) return title;
  const lower = title.toLowerCase();
  return (lower[0].toUpperCase() + lower.slice(1))
    .replace(/\bcbse\b/g, "CBSE")
    .replace(/\bkota\b/g, "Kota");
};

// Ids of the entries that school staff edit in the CMS.
export const GALLERY = {
  spotlight: 1000736,
  culture: 1000735,
  academics: 1000734,
  littleChamps: 1000730,
  staff: 1000989,
};
export const CALENDAR = { school: 1000832, littleChamps: 1000978 };

const mediaById = (id) => getJSON(`/wp/v2/media/${id}`);

export const fetchTicker = async () => {
  const [entry] = await getJSON("/wp/v2/marquee-bar?_embed");
  return entry?.acf?.marquee || "";
};

export const fetchGallery = async (id) => {
  const entries = await getJSON("/wp/v2/spotlight?_embed");
  const ids = entries.find((entry) => entry.id === id)?.acf?.spotlight ?? [];
  const media = await Promise.all(ids.map(mediaById));
  return media.map((item) => ({
    src: item.source_url,
    alt: item.alt_text || "Life at Emmanuel Mission School",
  }));
};

export const fetchCalendar = async (id) => {
  const entries = await getJSON("/wp/v2/ecalenders?_embed");
  const acf = entries.find((entry) => entry.id === id)?.acf ?? {};
  const media = await Promise.all([acf.ecal_left, acf.ecal_right].filter(Boolean).map(mediaById));
  return media.map((item) => item.source_url);
};

export const fetchDocuments = async () => {
  const entries = await getJSON("/wp/v2/mdp?_embed&per_page=100");
  const media = await Promise.all(entries.map((entry) => mediaById(entry.acf.mdp_file)));
  return media.map((item) => ({ title: decode(item.title.rendered), url: item.source_url }));
};

// The CMS has been publishing third-party gambling posts. Every genuine school
// article has a cover image uploaded to the school's own server and none of the
// spam does, so a post without one is treated as if it did not exist.
const toArticle = (post) => {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  const sizes = media?.media_details?.sizes;
  if (!media?.source_url?.startsWith(`${BaseURL}/wp-content/uploads/`)) return null;
  return {
    id: post.id,
    date: post.date,
    title: readable(decode(post.title.rendered)),
    image: (sizes?.medium_large ?? sizes?.large)?.source_url ?? media.source_url,
    cover: media.source_url,
    html: post.content?.rendered,
  };
};

export const fetchArticles = async () => {
  const posts = await getJSON(
    "/wp/v2/posts?per_page=100&_embed=wp:featuredmedia&_fields=id,date,title,_links,_embedded"
  );
  return posts.map(toArticle).filter(Boolean);
};

export const fetchArticle = async (id) => {
  const post = await getJSON(
    `/wp/v2/posts/${encodeURIComponent(id)}?_embed=wp:featuredmedia&_fields=id,date,title,content,_links,_embedded`
  );
  return toArticle(post);
};

// fetch() resolves on a 404 or 500, so the status has to be checked or a lost
// enquiry looks like a sent one.
export const sendEnquiry = async (enquiry) => {
  const res = await fetch(`${BaseURL}/wp-json/hardik_plugin/v1/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiry),
  });
  if (!res.ok) throw new Error(`Enquiry responded ${res.status}`);
};
