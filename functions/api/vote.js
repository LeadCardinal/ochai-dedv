// Cloudflare Pages Function: /api/vote
// Needs a KV namespace bound to the Pages project as VOTES.
const CHOICES = ["turkey", "ham"];
const COOKIE = "ochai_tg_vote";

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
      ...extra,
    },
  });

async function tally(kv) {
  const [t, h] = await Promise.all(CHOICES.map((c) => kv.get(`count:${c}`)));
  return { turkey: parseInt(t || "0", 10), ham: parseInt(h || "0", 10) };
}

export async function onRequestGet({ env, request }) {
  if (!env.VOTES) return json({ error: "storage not configured" }, 500);
  const voted = (request.headers.get("cookie") || "").includes(`${COOKIE}=`);
  return json({ ...(await tally(env.VOTES)), voted });
}

export async function onRequestPost({ env, request }) {
  if (!env.VOTES) return json({ error: "storage not configured" }, 500);

  // Soft one-vote-per-browser guard (cookie). Fine for a fun poll, not a ballot box.
  if ((request.headers.get("cookie") || "").includes(`${COOKIE}=`)) {
    return json({ ...(await tally(env.VOTES)), voted: true, duplicate: true }, 409);
  }

  let choice;
  try {
    ({ choice } = await request.json());
  } catch (e) {
    return json({ error: "bad request" }, 400);
  }
  if (!CHOICES.includes(choice)) return json({ error: "invalid choice" }, 400);

  // KV is not atomic: two simultaneous votes can occasionally collapse into one.
  const current = parseInt((await env.VOTES.get(`count:${choice}`)) || "0", 10);
  await env.VOTES.put(`count:${choice}`, String(current + 1));

  return json({ ...(await tally(env.VOTES)), voted: true, choice }, 200, {
    "set-cookie": `${COOKIE}=${choice}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,
  });
}
