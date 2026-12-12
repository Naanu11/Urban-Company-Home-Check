const E = require("../../public/engine.js");
const ok = (b) => ({ statusCode: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
exports.handler = async (event) => {
  let body = {}; try { body = JSON.parse(event.body || "{}"); } catch (e) {}
  const text = String(body.text || "").slice(0, 600), f = body.fields || {};
  const base = process.env.ANTHROPIC_BASE_URL, key = process.env.ANTHROPIC_API_KEY;
  const fallback = () => ok({ mode: "standard", plan: E.route(text, f) });
  if (!base || !key || !text.trim()) return fallback();
  try {
    const r = await fetch(base.replace(/\/$/, "") + "/v1/messages", { method: "POST", signal: AbortSignal.timeout(12000),
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: process.env.HC_MODEL || "claude-haiku-5-5", max_tokens: 300, system: E.SYSTEM, messages: [{ role: "user", content: JSON.stringify({ text, duration_hint: f.dur || null }) }] }) });
    if (!r.ok) return fallback();
    const t = (await r.json()).content[0].text, plan = E.sanitize(JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)), text);
    return plan ? ok({ mode: "ai", plan: Object.assign(plan, { dur: plan.dur === "unknown" ? (f.dur || "unknown") : plan.dur }) }) : fallback();
  } catch (e) { return fallback(); }
};
