import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

const URL_ = "https://ochai.dev/turkeyorhamvote/";
const TITLE = "Turkey or Ham? Cast Your Thanksgiving Vote | OchAI";
const DESC = "One question, two sides, zero compromise. Vote turkey or ham for your Thanksgiving favorite and watch the live tally.";
const OG_IMAGE = "https://inlanltghistyetrlprg.supabase.co/storage/v1/object/public/Site%20Media/social_weblink.webp";

const OPTIONS = [
  { id: "turkey", label: "Turkey", emoji: "🦃", blurb: "The classic. Tradition with a side of nap." },
  { id: "ham", label: "Ham", emoji: "🍖", blurb: "Glazed, sliced, unapologetic." },
];

const TurkeyOrHamVote = () => {
  const [counts, setCounts] = useState(null);
  const [voted, setVoted] = useState(false);
  const [choice, setChoice] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/vote")
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.turkey === "number") setCounts({ turkey: d.turkey, ham: d.ham });
        if (d.voted) setVoted(true);
      })
      .catch(() => {});
  }, []);

  const cast = async (id) => {
    if (busy || voted) return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/vote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ choice: id }),
      });
      const d = await r.json();
      if (typeof d.turkey === "number") setCounts({ turkey: d.turkey, ham: d.ham });
      if (r.ok || r.status === 409) {
        setVoted(true);
        setChoice(d.choice || id);
      } else {
        setError("Your vote didn't land. Give it another go.");
      }
    } catch (e) {
      setError("Your vote didn't land. Give it another go.");
    } finally {
      setBusy(false);
    }
  };

  const total = counts ? counts.turkey + counts.ham : 0;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={URL_} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="OchAI" />
        <meta property="og:url" content={URL_} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={URL_} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <meta name="twitter:image" content={OG_IMAGE} />
      </Helmet>

      <div className="min-h-screen bg-slate-950 text-white pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="text-sm uppercase tracking-widest text-cyan-400">Thanksgiving Showdown</p>
            <h1 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Turkey or Ham?</h1>
            <p className="text-lg text-slate-300 max-w-xl mx-auto">
              One vote per person. No pressure. Okay, a little pressure.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {OPTIONS.map((o) => {
              const n = counts ? counts[o.id] : 0;
              const mine = choice === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => cast(o.id)}
                  disabled={busy || voted}
                  aria-label={`Vote ${o.label}`}
                  className={`relative overflow-hidden text-left rounded-2xl border p-6 bg-slate-900/50 transition ${
                    mine ? "border-cyan-400" : "border-slate-800"
                  } ${voted ? "cursor-default" : "hover:border-cyan-400 hover:-translate-y-0.5"}`}
                >
                  {voted && (
                    <span
                      className="absolute inset-y-0 left-0 bg-cyan-500/15"
                      style={{ width: `${pct(n)}%` }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative block text-5xl">{o.emoji}</span>
                  <span className="relative block mt-3 text-2xl font-semibold">{o.label}</span>
                  <span className="relative block mt-1 text-sm text-slate-400">{o.blurb}</span>
                  {voted && (
                    <span className="relative block mt-4 text-lg font-bold text-cyan-300">
                      {pct(n)}% <span className="text-sm font-normal text-slate-400">({n})</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-6 min-h-[1.5rem] text-center text-sm text-slate-400" aria-live="polite">
            {error ||
              (voted
                ? `Thanks for voting${total ? `. ${total} votes and counting.` : "."}`
                : "Tap one to cast your vote.")}
          </p>

          {voted && (
            <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center">
              <h2 className="text-2xl font-bold">Hungry for more?</h2>
              <p className="mt-2 text-slate-300">
                I build fast websites and AI-powered apps for businesses across North Alabama and beyond.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href="/services/" className="rounded-full bg-cyan-500 px-5 py-2 font-semibold text-slate-950 hover:bg-cyan-400 transition-colors">
                  See services
                </a>
                <a href="/apps/" className="rounded-full border border-slate-700 px-5 py-2 hover:border-cyan-400 transition-colors">
                  Explore apps
                </a>
                <a href="/showcase/" className="rounded-full border border-slate-700 px-5 py-2 hover:border-cyan-400 transition-colors">
                  Watch The Pitch
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TurkeyOrHamVote;
