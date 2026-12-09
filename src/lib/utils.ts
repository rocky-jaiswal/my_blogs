import type { CollectionEntry } from "astro:content";

import { parse, compareDesc } from "date-fns";
import { getCollection } from "astro:content";

const DATE_FORMAT = "dd/MM/yyyy";

export const toDate = (date: string) => parse(date, DATE_FORMAT, new Date());

export const postToUrlComponents = (post: CollectionEntry<"blog">) => {
  const date = toDate(post.data.date);

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const datex = date.getDate();
  const title = post.id.substring(11); // remove the date part

  const monthPadded = month < 10 ? `0${month}` : `${month}`;

  return {
    year: String(year),
    month: monthPadded,
    dateStr: String(datex),
    date,
    title,
  };
};

export const sortedPosts = async () => {
  const posts = await getCollection("blog");

  return posts.sort((a, b) =>
    compareDesc(toDate(a.data.date), toDate(b.data.date))
  );
};

export const parseTags = (tags?: string): string[] => {
  if (!tags) return [];
  return tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
};

export const getExcerpt = (post: CollectionEntry<"blog">, maxLength = 190): string => {
  if (post.data.description) return post.data.description;
  const raw = post.body ?? "";
  const plain = raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) return plain;
  const cut = plain.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`;
};

export const readingTimeMinutes = (body?: string): number => {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
};
