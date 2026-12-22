/* WebMCP: lets an AI agent in the browser ask this page about Marco's
   projects instead of scraping it. Read-only. The data is the same JSON the
   home page renders (Hugo writes it into #site-projects). */
(function () {
  var el = document.getElementById("site-projects");
  if (!el) return;
  var data;
  try { data = JSON.parse(el.textContent); } catch (e) { return; }
  var all = [].concat(
    (data.list || []).map(function (p) { return Object.assign({ current: true }, p); }),
    (data.list_past || []).map(function (p) { return Object.assign({ current: false }, p); }));
  var shape = function (p) {
    return { title: p.title, url: p.url || "", repo: p.repo || "", current: p.current,
             stack: p.stack || [], description: p.description || "" };
  };

  var name = "list_projects";
  var title = "Marco Montanari's projects";
  var description = "List Marco Montanari's projects (current and past), optionally filtered by a word " +
    "in the title, description or stack. The full registry, with every service and how they connect, " +
    "is at https://ingmmo.com/projects/.";
  var inputSchema = { type: "object", properties: {
    query: { type: "string", description: "Word to look for, e.g. 'maps' or 'mcp'. Omit for all." },
    current_only: { type: "boolean", description: "Only projects still active." } } };
  var outputSchema = { type: "object", properties: {
    projects: { type: "array", items: { type: "object" } }, registry: { type: "string" } } };
  var annotations = { readOnlyHint: true };
  var execute = async function (args) {
    args = args || {};
    var q = (args.query || "").toLowerCase();
    var out = all.filter(function (p) {
      if (args.current_only && !p.current) return false;
      if (!q) return true;
      return [p.title, p.description, (p.stack || []).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0;
    }).map(shape);
    return { projects: out, registry: "https://ingmmo.com/projects/" };
  };

  try {
    if (window.toolManager && window.toolManager.registerTool) {
      window.toolManager.registerTool({ name: name, execute: execute, naturalLanguageProperties: {
        title: title, description: description, inputSchema: inputSchema, outputSchema: outputSchema,
        annotations: annotations } });
    } else if (document.modelContext && document.modelContext.registerTool) {
      document.modelContext.registerTool({ name: name, title: title, description: description,
        inputSchema: inputSchema, annotations: annotations, execute: execute });
    }
  } catch (e) { /* an agent-less browser: nothing to do */ }
})();
