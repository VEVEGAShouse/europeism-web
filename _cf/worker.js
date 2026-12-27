// Serves this website from Cloudflare exactly as GitHub Pages does: "/" and folders open their index.html, /privacy opens
// privacy.html, an address that does not exist shows 404.html, and www goes to the plain address.
// On the test copy (TEST in wrangler.json) search engines are asked to stay out, so there are never two of it in Google.
const EXT = /\.[a-z0-9]{1,8}$/i;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === `www.${env.DOMAIN}`) { url.hostname = env.DOMAIN; url.protocol = "https:"; return Response.redirect(url.href, 301); }
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });

    const file = (path) => env.ASSETS.fetch(new Request(new URL(path, url.origin), { method: req.method, headers: req.headers }));
    const found = (r) => r.status < 300 || r.status === 304;
    const path = url.pathname;
    let res = await file(path.endsWith("/") ? `${path}index.html` : path);
    if (!found(res) && !path.endsWith("/") && !EXT.test(path)) {
      res = await file(`${path}.html`);
      if (!found(res) && found(await file(`${path}/index.html`))) return Response.redirect(`${url.origin}${path}/${url.search}`, 301);
    }
    let status = res.status;
    if (!found(res)) { res = await env.ASSETS.fetch(new Request(new URL("/404.html", url.origin), { method: req.method })); status = 404; }

    const headers = new Headers(res.headers);
    headers.set("cache-control", "max-age=600");
    if (env.TEST) headers.set("x-robots-tag", "noindex, nofollow");
    return new Response(status === 304 ? null : res.body, { status, headers });
  },
};
