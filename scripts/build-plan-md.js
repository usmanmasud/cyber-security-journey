// Regenerates PLAN.md and RESOURCES.md from tracker/plan.js.
// Run from the repo root: node scripts/build-plan-md.js
const fs = require("fs");
const path = require("path");
const PLAN = require("../tracker/plan.js");
const root = path.join(__dirname, "..");

let n = 0, phase = "";
let md = "# 12-week plan\n\nGenerated from `tracker/plan.js`. Tick boxes here or in the tracker page.\n\n";
PLAN.weeks.forEach((w, wi) => {
  if (w.phase !== phase) { phase = w.phase; md += `## Phase: ${phase}\n\n`; }
  md += `### Week ${wi + 1}: ${w.title}\n\n**Goal:** ${w.goal}\n\n`;
  w.days.forEach(d => {
    n++;
    md += `- [ ] **Day ${n}: ${d.t}**${d.review ? " (review)" : ""}\n  - Learn: ${d.learn}\n  - Lab: ${d.lab}\n  - Write-up: ${d.out}\n`;
  });
  md += "\n";
});
fs.writeFileSync(path.join(root, "PLAN.md"), md);

let r = "# Resources\n\nFree unless marked. Prices change; check before paying.\n";
[...new Set(PLAN.resources.map(x => x.cat))].forEach(c => {
  r += `\n## ${c}\n\n| Resource | Cost | Why |\n|---|---|---|\n`;
  PLAN.resources.filter(x => x.cat === c).forEach(x => { r += `| [${x.name}](${x.url}) | ${x.cost} | ${x.why} |\n`; });
});
r += "\n## How to learn faster\n\n" + PLAN.accelerators.map(([b, s]) => `- **${b}.** ${s}`).join("\n") + "\n";
fs.writeFileSync(path.join(root, "RESOURCES.md"), r);
console.log(`PLAN.md: ${n} days, RESOURCES.md: ${PLAN.resources.length} resources`);
