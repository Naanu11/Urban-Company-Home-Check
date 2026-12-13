(function (root, f) { if (typeof module === "object") module.exports = f(); else root.Engine = f(); })(this, function () {
const CAT = { electrical: "Electrician, Plumber & Carpenter (electrical work)", plumbing: "Electrician, Plumber & Carpenter (plumbing)", carpentry: "Electrician, Plumber & Carpenter (carpentry)",
  appliance: "AC & Appliance Repair", cleaning: "Cleaning & Pest Control", painting: "Home Painting & Upgrade (waterproofing and seepage repair)" };
const S = (id, re, stage, w, l, q, steps) => ({ id, re, stage, w, l, q, steps });
const UNSAFE = /smell|burn|spark|shock|smok|sparking|short.?circuit/i;
const ITEMS = {
 fan: { n: "Ceiling fan", re: /\bfan\b|pankha/i, cat: "electrical", st: "listed", sg: [
  S("slow", /slow|dheer|weak|speed|barely|hawa|less air|wobble|noise/i, "early", "A fan that runs slower than before often has a tired capacitor, dust build-up or worn bearings. These rarely fix themselves.", "It usually keeps slowing until it barely turns, and a struggling motor can wear further.", ["Is it the capacitor, the bearings or the motor?", "What does the repair cost compared with a new fan?", "Will you check the regulator and wiring too?"]),
  S("unsafe", UNSAFE, "safety", "Burning smell, sparks or shocks can point to a wiring or motor fault.", "Faults like this can get worse quickly.", ["Can you check the wiring as well as the fan?"])] },
 ac: { n: "Air conditioner", re: /\bac\b|a\/c|air ?con|cooler|\bcooling/i, cat: "appliance", st: "listed", season: 3, sg: [
  S("weak", /weak|not cool|cooling|thanda|warm air|takes long|less cool/i, "early", "Weak cooling is often caused by dirty filters or coils, or low refrigerant gas.", "The unit works harder, uses more power, and a small fault can grow into a larger repair.", ["Does it need a service, a gas top-up or a repair?", "What does a service include?", "How do you check the gas level?"]),
  S("leak", /leak|drip|water/i, "soon", "Water dripping indoors usually means a blocked drain pipe or a dirty coil.", "Water can mark walls and ceilings and damage the unit.", ["Is the drain pipe blocked?", "Will you clean the coil as well?"]),
  S("unsafe", UNSAFE, "safety", "Burning smell or sparks from an AC can mean an electrical fault.", "Faults like this can get worse quickly.", ["Can you check the electrical connection?"]),
  S("routine", /service|due|routine|clean|summer|season|before/i, "season", "A yearly service before the hot season keeps cooling steady.", "Skipping it can lead to a breakdown in peak use.", ["What does the yearly service include?"])] },
 purifier: { n: "Water purifier", re: /purifier|\bro\b|water filter/i, cat: "appliance", st: "listed", sg: [
  S("flow", /taste|smell|odou?r|flow|slow|leak|noise|filter|membrane/i, "early", "Changes in taste, smell or flow often mean filters or the membrane need changing.", "Water quality can drop and the pump can strain.", ["Which filters are due for your model?", "How is the water quality checked?"])] },
 geyser: { n: "Geyser", re: /geyser|water heater/i, cat: "appliance", st: "listed", season: 11, sg: [
  S("heat", /slow|heat|hot|warm|noise|trip/i, "early", "Slow heating or noise often means scale build-up or a worn element.", "Heating gets slower and uses more power.", ["Is it scale, the element or the thermostat?"]),
  S("unsafe", /leak|shock|spark|smell|burn/i, "safety", "A leaking or shocking geyser is unsafe to use.", "Water and electricity together are dangerous.", ["Can you check for leaks and earthing?"])] },
 fridge: { n: "Refrigerator", re: /fridge|refrigerator/i, cat: "appliance", st: "listed", sg: [
  S("cool", /not cool|cooling|warm|ice|noise|leak|smell/i, "soon", "Poor cooling can spoil food and usually points to a gas, fan or compressor problem.", "Food spoils and the compressor can fail.", ["Is it the gas, the fan or the compressor?"])] },
 washer: { n: "Washing machine", re: /washing machine|washer/i, cat: "appliance", st: "listed", sg: [
  S("fault", /drain|spin|noise|vibrat|leak|not start|stuck/i, "soon", "Draining, spin or noise problems often come from a blocked pump or worn parts.", "Water can pool and parts can wear further.", ["Is it the pump, the belt or the bearings?"])] },
 tap: { n: "Tap, sink or drain", re: /\btap\b|sink|drain|clog|block|nal\b|pipe|flush|toilet/i, cat: "plumbing", st: "likely", sg: [
  S("blocked", /overflow|fully block|completely|not draining|water (is )?(stuck|rising)|clogged/i, "urgent", "A blocked drain or overflow can spread water to floors and walls.", "Water damage and smell can follow.", ["How will you clear the blockage?", "Is there a pipe problem behind it?"], ["Stop using the sink and the taps connected to it.", "If water keeps rising, turn off the supply valve under the sink.", "Open the app to check the earliest slot."]),
  S("slow", /slow|gurgl|smell|drip|leak|low pressure/i, "early", "A slow drain or a drip usually means build-up or a worn washer that grows over time.", "It tends to become a full blockage or a larger leak.", ["Is it build-up or a worn part?"])] },
 door: { n: "Cupboard, door or lock", re: /cupboard|wardrobe|door|lock|latch|hinge|window|almirah/i, cat: "carpentry", st: "likely", sg: [
  S("stuck", /stuck|jam|not lock|won.?t lock|loose|rolling|slid|hinge|creak/i, "early", "Doors and locks usually jam from worn tracks, loose screws or a misaligned latch.", "It tends to get harder to use, and a lock that fails can leave a cupboard open or shut.", ["Can you repair this type of door or lock?", "Do you carry the spare part?"])] },
 switch: { n: "Wiring, switches or sockets", re: /switch|socket|wiring|mcb|fuse|plug|light|flicker|trip/i, cat: "electrical", st: "listed", sg: [
  S("unsafe", new RegExp(UNSAFE.source + "|warm|hot|buzz", "i"), "safety", "A warm switch, sparks, buzzing or a burning smell can mean a loose or overloaded connection.", "Faults like this can get worse quickly.", ["Can you check the load and the connections?"]),
  S("flicker", /flicker|trip|dim|loose|not working/i, "soon", "Flickering or tripping often comes from loose connections or an overloaded circuit.", "It can worsen and damage appliances.", ["Is it a loose point or an overloaded circuit?"])] },
 seepage: { n: "Wall damp or seepage", re: /seep|damp|leak(ing)? wall|peel|dampness|moist|stain|ceiling leak/i, cat: "painting", st: "listed", season: 6, sg: [
  S("damp", /./, "soon", "Damp patches and peeling paint mean water is getting into the wall.", "Seepage spreads and is worst in the monsoon.", ["Where is the water coming from?", "Is waterproofing needed or only paint?"])] },
 pest: { n: "Pests", re: /cockroach|termite|rodent|rat\b|ants?\b|bed ?bug|mosquito|pest/i, cat: "cleaning", st: "listed", sg: [
  S("seen", /./, "early", "Seeing pests usually means a nest or entry point nearby.", "Numbers tend to grow.", ["Which treatment suits this pest?", "How long is it effective?"])] }
};
const ORDER = { safety: 0, urgent: 1, soon: 2, early: 3, wait: 4 };
const LABEL = { safety: "Safety first", urgent: "Needs attention today", soon: "Fix soon", early: "Early warning", wait: "Can wait" };
const TOOLS = ["symptom_guide", "season_calendar", "coverage_lookup", "move_in_plan"];
const INTENTS = ["symptom", "move_in", "coverage", "clarify", "redirect"];
const BAN = /book now|hurry|last chance|offer|discount|limited time|don'?t miss|act now|you must|before it'?s too late/i;
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function detectItem(t) { for (const k in ITEMS) if (ITEMS[k].re.test(t)) return k; return null; }
function route(text, f) {
  f = f || {}; const t = text || "";
  if (/gas (leak|smell)|smell(s|ing)? (of )?gas|lpg|on fire|smoke from|electric shock|someone is hurt/i.test(t)) return { intent: "redirect", item: null, dur: "unknown", tools: [], src: "standard" };
  if (/moved|moving|new (home|house|flat|apartment)|shifted|shifting|just shift/i.test(t)) return { intent: "move_in", item: null, dur: "unknown", tools: ["move_in_plan"], src: "standard" };
  const item = detectItem(t);
  if (/do(es)? (you|they|urban|uc)|cover|offer|provide|available|bridal|makeup|facial|massage|salon|laser/i.test(t) && !/slow|weak|not work|broken|leak|noise|stuck|smell|clog/i.test(t)) return { intent: "coverage", item, dur: "unknown", tools: ["coverage_lookup"], src: "standard" };
  if (item) { const tools = ["symptom_guide", "coverage_lookup"]; if (ITEMS[item].season) tools.push("season_calendar");
    return { intent: "symptom", item, dur: f.dur || (/week|dino|hafte/i.test(t) ? "weeks" : /month|mahin/i.test(t) ? "months" : "unknown"), signs: t, tools, src: "standard" }; }
  return { intent: "clarify", item: null, dur: "unknown", tools: [], src: "standard" };
}
function sanitize(p, text) {
  if (!p || !INTENTS.includes(p.intent) || (p.confidence != null && p.confidence < 0.6)) return null;
  const item = ITEMS[p.item] ? p.item : detectItem(text || "");
  let tools = (p.tools || []).map(x => (typeof x === "string" ? x : x && x.name)).filter(x => TOOLS.includes(x));
  tools = [...new Set(tools)];
  if (p.intent === "symptom") { if (!item) return null; if (!tools.includes("symptom_guide")) tools.unshift("symptom_guide"); }
  if (p.intent === "move_in" && !tools.includes("move_in_plan")) tools = ["move_in_plan"];
  if (p.intent === "coverage" && !tools.includes("coverage_lookup")) tools = ["coverage_lookup"];
  if (["clarify", "redirect"].includes(p.intent)) tools = [];
  return { intent: p.intent, item: item || null, dur: ["now", "weeks", "months"].includes(p.duration) ? p.duration : (p.dur || "unknown"), signs: text, tools, src: "ai" };
}
function monthsAway(start, m) { return (start - 1 - m + 12) % 12; }   // m: 0-11 current month
function run(plan, ctx) {
  ctx = ctx || {}; const now = ctx.now || new Date(), m = now.getMonth(), out = { intent: plan.intent, tools: plan.tools.slice(), src: plan.src };
  const it = ITEMS[plan.item];
  if (plan.intent === "redirect") { out.stage = "safety"; out.title = "This is an emergency, not a booking"; out.reason = "If there is a gas smell, fire, smoke, an electric shock or someone is hurt, leave the area, switch off the power if it is safe, and call your local emergency number first."; return out; }
  if (plan.intent === "clarify" || (!it && plan.intent !== "move_in")) { out.clarify = true; return out; }
  if (plan.tools.includes("coverage_lookup") && it) out.cover = { label: CAT[it.cat], status: it.st, item: it.n };
  if (plan.intent === "move_in") { out.tasks = nextJobs(now, plan.first || "", plan.moved === undefined ? "week" : plan.moved); out.when = now; return out; }
  if (plan.intent === "coverage") return out;
  const sign = it.sg.find(s => s.re.test(plan.signs || "")) || null; out.item = it.n;
  let stage = "wait", why = "You haven't described a problem. Here is when this is worth checking.", left = null, q = [], steps = null;
  if (sign) { stage = sign.stage; why = sign.w; left = sign.l; q = sign.q; steps = sign.steps;
    if (stage === "early" && ["weeks", "months"].includes(plan.dur)) { stage = "soon"; why += " You have noticed it for a while, so it is worth fixing soon."; } }
  if (it.season && plan.tools.includes("season_calendar")) { const a = monthsAway(it.season, m), name = MON[it.season - 1];
    out.season = { month: name, away: a, text: a === 0 ? "The season for this is here now." : `The season where this matters starts around ${name}, about ${a} month${a > 1 ? "s" : ""} from now.` };
    if (sign && sign.stage === "season") { stage = a <= 2 ? "soon" : "wait"; why = sign.w + (a <= 2 ? " The season is close, so a service now fits." : " The season is not close, so this can wait."); out.recheck = new Date(now.getFullYear(), (it.season - 3 + 12) % 12, 1); if (out.recheck < now) out.recheck.setFullYear(out.recheck.getFullYear() + 1); } }
  Object.assign(out, { stage, why, left, q, steps }); return out;
}
const ADD = {
 cleaning: [["Look at bathroom fittings and drains for slow leaks", "Deep cleaning often shows drips and damp that were hidden.", "plumbing", 14], ["Check the AC filters if you use an AC", "Dust from a clean-up settles in the filters.", "appliance", 14]],
 appliance: [["Test the switch and socket the appliance uses", "A heavy appliance can loosen a point over time.", "electrical", 14], ["Check the date on your water purifier filters", "Often missed when other appliances are serviced.", "appliance", 21]],
 fixit: [["Look for damp near the pipes or walls that were worked on", "Small leaks can show up a few weeks after a repair.", "painting", 21], ["Test other switches and door latches", "A repair visit often shows other loose parts.", "carpentry", 14]],
 painting: [["Check window frames and the roof edge for damp before the rains", "New paint can hide seepage until the monsoon.", "painting", 30], ["Clean floors and fittings of paint dust", "Dust settles everywhere after painting.", "cleaning", 7]],
 pest: [["Ask the professional how long to wait before cleaning treated areas", "Cleaning too soon can undo the treatment.", "cleaning", 3]] };
const SKIP = { cleaning: ["cleaning"], appliance: ["appliance"], fixit: ["plumbing", "electrical", "carpentry"], painting: ["painting"], pest: [], other: [] };
function nextJobs(now, first, moved) {
  const y = now.getFullYear(), cur = now.getMonth() + 1, add = d => new Date(now.getTime() + d * 864e5), skip = SKIP[first] || [], out = [];
  const MV = [["week", "Check taps, flush and drains for leaks and pressure", "Leaks are easiest to fix before the walls and floors are in use.", "plumbing", 7], ["week", "Test switches, sockets and the fuse box", "Loose or warm points show up early.", "electrical", 7],
   ["week", "Drilling and fittings: curtain rods, shelves, door latches", "Most people bundle these in the first days.", "carpentry", 7], ["month", "Deep clean the bathrooms and kitchen if not done before moving in", "Easier while the house is still mostly empty.", "cleaning", 30],
   ["month", "Check when the AC and water purifier were last serviced", "If you don't know, a service may be overdue.", "appliance", 30]];
  if (moved === "week" || moved === "month") MV.forEach(([w, t, why, cat, d]) => { if (w === "week" && moved !== "week") return; if (!skip.includes(cat)) out.push({ kind: "Because you just moved in", t, why, cat, due: add(d) }); });
  (ADD[first] || []).forEach(([t, why, cat, d]) => out.push({ kind: "Worth a look after your first booking", t, why, cat, due: add(d) }));
  [["Service the AC before March", "Avoids a breakdown in peak use.", "appliance", 3], ["Check walls and window frames for damp before June", "Seepage is worst in the monsoon.", "painting", 6], ["Check the geyser before November", "Avoids a cold-water surprise.", "appliance", 11]].forEach(([t, why, cat, m]) => {
    let st = new Date(y, m - 1, 1); if (st < now) st = new Date(y + 1, m - 1, 1); const due = new Date(st.getTime() - 14 * 864e5), days = (due - now) / 864e5;
    if (cur === m || (days <= 100 && days >= -14)) out.push({ kind: cur === m ? "This season, now" : "Coming up in the next 3 months", t, why, cat, due: cur === m || days < 3 ? add(3) : due }); });
  return out.slice(0, 6);
}
function textOf(r) { return JSON.stringify([r.why, r.left, r.q, r.steps, r.tasks && r.tasks.map(t => t.t + t.why)]); }
return { ITEMS, CAT, LABEL, ORDER, TOOLS, INTENTS, BAN, route, sanitize, run, textOf, detectItem,
  SYSTEM: "You route a customer's home problem to tools for Home Check. You never write advice; you only choose tools. Reply with JSON only: {\"intent\":\"symptom|move_in|coverage|clarify|redirect\",\"item\":\"" + Object.keys(ITEMS).join("|") + "|null\",\"duration\":\"now|weeks|months|unknown\",\"tools\":[\"symptom_guide|season_calendar|coverage_lookup|move_in_plan\"],\"confidence\":0-1}. Rules: symptom -> symptom_guide + coverage_lookup, add season_calendar for ac, geyser or seepage; move_in -> move_in_plan; coverage question -> coverage_lookup only; gas smell, fire, shock or injury -> redirect with no tools; unclear or unrelated -> clarify with no tools. Understand English, Hindi and Hinglish. Never mention prices, offers or booking." };
});
