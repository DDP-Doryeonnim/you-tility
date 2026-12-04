// You-tility 인스타그램 릴스 초경량 Cloudflare Workers 중계기 (ES Module)
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(req) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    const reqUrl = new URL(req.url);
    const media = reqUrl.searchParams.get("media");
    if (media && /^https:\/\/[^/]*(cdninstagram\.com|fbcdn\.net|rapidcdn\.app|instagram\.com)\//i.test(media)) {
      const res = await fetch(media, { headers: { "User-Agent": "Mozilla/5.0" } });
      return new Response(res.body, { status: res.status, headers: { ...CORS, "Content-Type": "video/mp4" } });
    }
    let target = reqUrl.searchParams.get("url");
    if (!target && req.method === "POST") target = (await req.json().catch(() => ({}))).url;
    if (!target || !/instagram\.com\/(?:[^/\s]+\/)?(reel|reels|p|tv|share)\//i.test(target)) {
      return Response.json({ error: "Invalid Instagram URL" }, { status: 400, headers: CORS });
    }
    const clean = target.split("?")[0].replace(/\/reels\//i, "/reel/").replace(/\/?$/, "/");
    const upstreams = [
      `https://backend1.tioo.eu.org/igdl?url=${encodeURIComponent(clean)}`,
      `https://backend2.tioo.eu.org/igdl?url=${encodeURIComponent(clean)}`,
      `https://nayan-video-downloader.vercel.app/ndown?url=${encodeURIComponent(clean)}`
    ];
    for (const ep of upstreams) {
      const j = await fetch(ep, { headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" } }).then(r => r.ok ? r.json() : null).catch(() => null);
      const list = Array.isArray(j) ? j : (Array.isArray(j?.data) ? j.data : (Array.isArray(j?.result) ? j.result : []));
      const hit = list.find(x => x && typeof x.url === "string" && /^https?:\/\//i.test(x.url) && !/snapsave\.app&/i.test(x.url));
      if (hit) {
        return Response.json({ status: "ok", url: hit.url, proxyUrl: `${reqUrl.origin}/?media=${encodeURIComponent(hit.url)}` }, { headers: CORS });
      }
    }
    return Response.json({ error: "Video URL not found" }, { status: 404, headers: CORS });
  }
};
