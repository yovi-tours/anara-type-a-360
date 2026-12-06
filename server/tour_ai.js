/* Tour guide brain on Claude: same prompt, bank and validation as the Gemini path; Gemini stays as fallback (env TOUR_AI = "gemini" forces it). Shares the monthly AI cap. */
async function TOURAI(env, sys, contents) {
  try {
    var mk = "ai:" + new Date().toISOString().slice(0, 7), cap = +(env.AI_CAP || 4.5), sp = +(await env.LOGS.get(mk)) || 0;
    if (sp >= cap) return null;
    var cut = sys.indexOf("\nLINES (key: text)\n"), head = cut > 0 ? sys.slice(0, cut) : sys, tail = cut > 0 ? sys.slice(cut + 1) : "";
    var msgs = [];
    contents.forEach(function (c) { var role = c.role === "model" ? "assistant" : "user", t = (c.parts && c.parts[0] && c.parts[0].text) || ""; if (!t) return; if (!msgs.length && role !== "user") return; if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += "\n" + t; else msgs.push({ role: role, content: t }) });
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
    var sysb = tail ? [{ type: "text", text: tail, cache_control: { type: "ephemeral", ttl: "1h" } }, { type: "text", text: head }] : [{ type: "text", text: head }];
    var body = { model: env.AI_MODEL || "claude-haiku-5-5", max_tokens: 200, system: sysb, messages: msgs,
      tools: [{ name: "pick", description: "Pick the recorded line keys to play, in order, and an optional room id to go to.", input_schema: { type: "object", properties: { keys: { type: "array", items: { type: "string" }, maxItems: 3 }, go: { type: "string" } }, required: ["keys"] } }],
      tool_choice: { type: "tool", name: "pick" } };
    var ac = new AbortController(), tm = setTimeout(function () { ac.abort() }, 5000);
    var r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", signal: ac.signal, headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" }, body: JSON.stringify(body) });
    clearTimeout(tm);
    var j = await r.json(); if (j.error) return null;
    var u = j.usage || {}, cost = ((u.input_tokens || 0) * .1 + (u.cache_read_input_tokens || 0) * .01 + (u.cache_creation_input_tokens || 0) * .2 + (u.output_tokens || 0) * .5) / 1e6;
    try { await env.LOGS.put(mk, String(Math.round((sp + cost) * 1e6) / 1e6), { expirationTtl: 34560000 }) } catch (e) {}
    var tu = (j.content || []).find(function (x) { return x.type === "tool_use" });
    if (!tu || !tu.input || !Array.isArray(tu.input.keys)) return null;
    var o = { keys: tu.input.keys.map(String), model: "claude" }; if (tu.input.go) o.go = String(tu.input.go); return o;
  } catch (e) { return null }
}
