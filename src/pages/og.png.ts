import type { APIRoute } from "astro";
import { readFile } from "fs/promises";
import { join } from "path";
import config from "@/config";

export const GET: APIRoute = async () => {
  // Fall back to static default OG image (avoids font fetch which is
  // unavailable in restricted/offline build environments).
  const path = join("public", config.site.ogImage ?? "default-og.jpg");
  const buffer = await readFile(path);
  return new Response(buffer, {
    headers: { "Content-Type": "image/jpeg" },
  });
};
