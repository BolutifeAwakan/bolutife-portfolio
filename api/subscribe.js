// Email sign-ups ("New thoughts by email"). The visitor only ever sees a simple form on the site;
// where the address goes is decided here, on the server.
// Each sign-up is validated and written as one JSON line ("ba_signup") to the function log and,
// if SUBSCRIBE_FORWARD_URL (or LEADS_FORWARD_URL) is set, posted there: a Zapier or Make webhook
// that adds the person to the Conectr list, a Google Sheet script, or a newsletter provider.
// The reply says whether the address was stored somewhere lasting, so the page can fall back
// to an email request instead of losing it.

const text = (v, n) => (typeof v === "string" ? v.trim().slice(0, n).replace(/[\u0000-\u001f<>]/g, "") : "");

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end();
  }
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 2048) break;
  }
  let e;
  try {
    e = JSON.parse(body);
  } catch {
    res.statusCode = 400;
    return res.end();
  }
  const s = {
    t: "ba_signup",
    at: new Date().toISOString(),
    email: text(e && e.email, 200).toLowerCase(),
    source: text(e && e.source, 40) || "site",
    page: text(e && e.page, 80),
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email) || (e && e.company)) {
    res.statusCode = 422;
    return res.end();
  }
  console.log(JSON.stringify(s));
  const url = process.env.SUBSCRIBE_FORWARD_URL || process.env.LEADS_FORWARD_URL;
  let stored = false;
  if (url) {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s), signal: AbortSignal.timeout(4000) });
      stored = r.ok;
    } catch (err) {
      console.error("Signup forward failed:", err.message);
    }
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ ok: true, stored }));
}
