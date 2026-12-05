// SPDX-License-Identifier: AGPL-3.0-or-later
// opengym.nl — static landing page + invite request endpoint.
//
// Everything except POST /api/invite is served straight from ./public (Workers static assets).
// /api/invite forwards a request for an invite code to the INVITE_TO secret via Cloudflare
// Email Routing. The recipient never appears in the page or in this repo.
// The requester's address goes in Reply-To, so you can answer with the code by simply replying.

import { EmailMessage } from "cloudflare:email";

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/invite") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405, { Allow: "POST" });
      return handleInvite(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleInvite(request, env) {
  // Only accept submissions from our own page.
  const origin = request.headers.get("Origin");
  const allowed = (env.ALLOWED_ORIGINS || "https://opengym.nl").split(",").map((s) => s.trim());
  if (!origin || !allowed.includes(origin)) return json({ ok: false, error: "origin" }, 403);

  // Optional per-IP rate limit (see wrangler.jsonc).
  if (env.INVITE_LIMIT) {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const { success } = await env.INVITE_LIMIT.limit({ key: ip });
    if (!success) return json({ ok: false, error: "rate" }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (body.website) return json({ ok: true });

  const email = String(body.email || "").trim();
  if (email.length > 254 || !EMAIL_RE.test(email)) return json({ ok: false, error: "invalid" }, 400);
  const lang = body.lang === "en" ? "en" : "nl";

  const from = env.INVITE_FROM || "noreply@opengym.nl";
  const to = env.INVITE_TO; // secret: verified destination address, kept out of the repo
  if (!to) {
    console.error("INVITE_TO secret is not set");
    return json({ ok: false, error: "send", code: "NO_RECIPIENT" }, 500);
  }
  const now = new Date();
  const raw = [
    `From: openGym.nl <${from}>`,
    `To: ${to}`,
    `Reply-To: ${email}`,
    `Subject: Invite-aanvraag: ${email}`,
    `Date: ${now.toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@opengym.nl>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    "Nieuwe aanvraag voor een invite code via opengym.nl.",
    "",
    `E-mail: ${email}`,
    `Taal:   ${lang === "en" ? "Engels" : "Nederlands"}`,
    `Tijd:   ${now.toISOString()}`,
    "",
    "Beantwoord deze mail om de code te sturen (Reply-To staat op de aanvrager).",
    "",
  ].join("\r\n");

  try {
    await env.INVITE_MAIL.send(new EmailMessage(from, to, raw));
  } catch (e) {
    console.error("invite send failed", e && e.code, e && e.message);
    // Only the error code goes back to the browser: the message may contain the recipient.
    return json({ ok: false, error: "send", code: String((e && e.code) || (e && e.name) || "unknown") }, 502);
  }
  return json({ ok: true });
}

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}
