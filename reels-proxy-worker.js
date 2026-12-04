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
    if (media && /^https:\/\/[^/]*(cdninstagram\.com|fbcdn\.net|instagram\.com)\//i.test(media)) {
      const res = await fetch(media, { headers: { "User-Agent": "Mozilla/5.0", "Referer": "https://www.instagram.com/" } });
      return new Response(res.body, { status: res.status, headers: { ...CORS, "Content-Type": res.headers.get("Content-Type") || "video/mp4" } });
    }
    let target = reqUrl.searchParams.get("url");
    if (!target && req.method === "POST") target = (await req.json().catch(() => ({}))).url;
    if (!target || !/instagram\.com\/(reel|reels|p)\//i.test(target)) {
      return Response.json({ error: "Invalid Instagram URL" }, { status: 400, headers: CORS });
    }
    const clean = target.split("?")[0].replace(/\/$/, "");
    const ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
    for (const pageUrl of [`${clean}/embed/captioned/`, `${clean}/`]) {
      const html = await fetch(pageUrl, { headers: { "User-Agent": ua, "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8" } }).then(r => r.text()).catch(() => "");
      const m = html.match(/"video_url":"(https?:\\\/\\\/[^"]+)"/) || html.match(/property="og:video(?::secure_url)?"\s+content="([^"]+)"/i) || html.match(/<video[^>]+src="([^"]+)"/i);
      if (m && m[1]) {
        const videoUrl = m[1].replace(/\\u0026/g, "&").replace(/\\\//g, "/").replace(/&amp;/g, "&");
        return Response.json({ status: "ok", url: videoUrl, proxyUrl: `${reqUrl.origin}/?media=${encodeURIComponent(videoUrl)}` }, { headers: CORS });
      }
    }
    return Response.json({ error: "Video URL not found" }, { status: 404, headers: CORS });
  }
};
