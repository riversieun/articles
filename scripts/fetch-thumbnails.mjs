#!/usr/bin/env node
/**
 * 원문 썸네일 주소 수집.
 * data/raw.ts 의 글 주소마다 원문이 공유용으로 내건 대표 이미지 주소를 찾아 data/thumbnails.json 에 적는다.
 * 이미지 파일은 내려받지 않는다(우리 서버에 복제본을 두지 않고, 화면에서 원 주소를 그대로 불러온다).
 *
 *   node scripts/fetch-thumbnails.mjs          # 새로 찾은 글만
 *   node scripts/fetch-thumbnails.mjs --all    # 전부 다시
 *
 * 출처별 방법
 *   YouTube   : 공식 oEmbed API(thumbnail_url). maxresdefault 가 있으면 그것, 없으면 hqdefault.
 *   Medium    : 글 페이지가 봇을 막아 403. 출판물 RSS(/feed)의 첫 이미지를 쓴다. RSS 에 없는(오래된) 글은 실패로 남긴다.
 *   NN/G      : 수집하지 않는다. 아티클 목록에 썸네일이 있는 글만 via "nng-list" 로 직접 적고(--all 로도 지우지 않는다), 나머지는 화면에서 사이트 로고를 쓴다.
 *   그 밖      : 글 HTML 의 og:image → twitter:image.
 * 찾은 주소는 실제로 이미지가 오는지(200, image/*) 한 번 더 확인한다.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const RAW = new URL("../data/raw.ts", import.meta.url);
const OUT = new URL("../data/thumbnails.json", import.meta.url);
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
const all = process.argv.includes("--all");

// raw.ts 는 한 글의 id·url 이 한 줄에 있다: id: 'r1', ... url: 'https://...'
const items = [...readFileSync(RAW, "utf8").matchAll(/id: '([^']+)'[^\n]*?url: '([^']+)'/g)].map(([, id, url]) => ({ id, url }));
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
// 손으로 적은 NN/G 목록 썸네일은 --all 로 다시 모을 때도 남긴다
const out = all ? Object.fromEntries(Object.entries(prev).filter(([, t]) => t.via === "nng-list")) : { ...prev };

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x2F;/g, "/").replace(/&quot;/g, '"');
const get = (url) => fetch(url, { headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*" }, redirect: "follow", signal: AbortSignal.timeout(20000) });

function ytId(url) {
  const u = new URL(url);
  if (u.hostname === "youtu.be") return u.pathname.slice(1);
  if (u.hostname.endsWith("youtube.com")) return u.searchParams.get("v");
  return null;
}
const isMedium = (url) => /(^|\.)medium\.com$|^uxdesign\.cc$|^uxplanet\.org$|^bootcamp\.uxdesign\.cc$/.test(new URL(url).hostname);

async function isImage(url) {
  try {
    const r = await fetch(url, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(20000) });
    return r.ok && (r.headers.get("content-type") || "").startsWith("image/");
  } catch {
    return false;
  }
}

async function viaYouTube(id) {
  const r = await get(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`);
  if (!r.ok) throw new Error(`oEmbed ${r.status}`);
  const j = await r.json();
  const max = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return { src: (await isImage(max)) ? max : j.thumbnail_url, via: "youtube-oembed" };
}

function metaImage(html) {
  for (const key of ["og:image", "twitter:image", "og:image:url"]) {
    const tag = html.match(new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*>`, "i"))?.[0];
    const content = tag?.match(/content=["']([^"']+)["']/i)?.[1];
    if (content) return decode(content);
  }
  return null;
}

async function viaHtml(url) {
  const r = await get(url);
  if (!r.ok) throw new Error(`page ${r.status}`);
  const src = metaImage(await r.text());
  if (!src) throw new Error("og:image 없음");
  return { src: new URL(src, url).href, via: "og-image" };
}

async function viaMediumRss(url) {
  const u = new URL(url);
  // medium.com/@user/slug → /feed/@user, 출판물 도메인 → /feed
  const feed = u.hostname === "medium.com" ? `https://medium.com/feed/${u.pathname.split("/")[1]}` : `${u.origin}/feed`;
  const r = await get(feed);
  if (!r.ok) throw new Error(`rss ${r.status}`);
  const xml = await r.text();
  const slugId = u.pathname.split("-").pop();
  const item = xml.split("<item>").find((it) => it.includes(slugId));
  if (!item) throw new Error("RSS 에 없는 글(오래됨)");
  const src = item.match(/<img[^>]+src="([^"]+)"/)?.[1];
  if (!src) throw new Error("RSS 본문에 이미지 없음");
  return { src: decode(src), via: "medium-rss" };
}

/** 목록 썸네일에 맞게 작은 크기를 요청한다(이미지 서버가 크기 파라미터를 지원하는 경우만). 가장 큰 칸이 홈 카드(약 380px, 2배 화면) */
function sized(src) {
  const u = new URL(src);
  if (u.hostname === "cdn.sanity.io") {
    u.searchParams.set("w", "960");
    u.searchParams.set("q", "75");
    u.searchParams.set("fm", "jpg");
    u.searchParams.delete("auto");
    return u.href;
  }
  if (u.hostname === "i.ytimg.com") return src.replace(/\/(maxresdefault|hqdefault)\.jpg$/, "/sddefault.jpg");
  if (u.hostname === "cdn-images-1.medium.com") return src.replace(/\/max\/\d+\//, "/max/960/");
  return src;
}

async function resolve(url) {
  const yt = ytId(url);
  if (yt) return viaYouTube(yt);
  if (isMedium(url)) {
    try {
      return await viaHtml(url);
    } catch {
      return viaMediumRss(url);
    }
  }
  return viaHtml(url);
}

const today = new Date().toISOString().slice(0, 10);
for (const { id, url } of items) {
  if (!all && out[id]?.src) continue;
  if (/(^|\.)nngroup\.com$/.test(new URL(url).hostname)) continue; // NN/G 는 자동 수집하지 않는다(CLAUDE.md "글 등록")
  try {
    const t = await resolve(url);
    t.src = sized(t.src);
    if (!(await isImage(t.src))) throw new Error("이미지 응답 아님");
    out[id] = { ...t, checked: today };
    console.log(`ok   ${id.padEnd(6)} ${t.via.padEnd(15)} ${t.src.slice(0, 90)}`);
  } catch (e) {
    out[id] = { src: null, error: String(e.message || e), checked: today };
    console.log(`fail ${id.padEnd(6)} ${e.message || e}`);
  }
}
writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
