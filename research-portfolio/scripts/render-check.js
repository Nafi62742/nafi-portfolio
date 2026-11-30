const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const sandbox = { window: {}, document: { getElementById: () => null }, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'data', 'portfolio-data.js'), 'utf8'), sandbox);
sandbox.window.document = sandbox.document;
vm.runInContext(fs.readFileSync(path.join(root, 'app.js'), 'utf8'), sandbox);

const app = sandbox.window.PortfolioApp;
const data = sandbox.window.PORTFOLIO_DATA;
const html = app.buildHTML(data, 'local file', false);
const htmlSupabase = app.buildHTML(data, 'Supabase', true);
const seedSql = fs.readFileSync(path.join(root, 'supabase', 'seed.sql'), 'utf8');
const schemaSql = fs.readFileSync(path.join(root, 'supabase', 'schema.sql'), 'utf8');

const seedJsonMatch = seedSql.match(/\$portfolio\$([\s\S]*)\$portfolio\$::jsonb/);
let seedJsonValid = false;
if (seedJsonMatch) {
  try {
    const parsed = JSON.parse(seedJsonMatch[1]);
    seedJsonValid = parsed.profile && parsed.profile.title === data.profile.title && parsed.publications.length === 3;
  } catch (_) {
    seedJsonValid = false;
  }
}

const checks = [
  ['has nav, scroll progress bar & scrollspy targets', html.includes('id="scroll-progress-bar"') && (html.match(/data-nav-target="/g) || []).length === 7],
  ['has live hero canvas & 3 modes (AWS, Forecast, ML)', html.includes('id="hero-viz"') && html.includes('data-viz-mode="aws"') && html.includes('data-viz-mode="forecast"') && html.includes('data-viz-mode="ml"')],
  ['has 4 KPI cells with count-up metadata', (html.match(/data-count-target="/g) || []).length === 4],
  ['has scroll reveal & chart reveal hooks', (html.match(/data-reveal/g) || []).length >= 20 && (html.match(/data-chart-reveal/g) || []).length >= 3],
  ['has 3 publications with BibTeX & methodology', (html.match(/class="pub"/g) || []).length === 3 && (html.match(/data-copy-bib="/g) || []).length === 3 && (html.match(/data-toggle-method="/g) || []).length === 3],
  ['has 2 jobs & 7 projects with org filter', (html.match(/class="job"/g) || []).length === 2 && (html.match(/class="proj"/g) || []).length === 7 && html.includes('data-org-filter="XORGeek"')],
  ['has 10 interactive tech frequency bars', (html.match(/data-tech-filter="/g) || []).length === 10],
  ['has animated timeline svg, pulse rings & readout', html.includes('<svg class="tl"') && html.includes('tl__pub-ring') && html.includes('id="tl-readout"')],
  ['has inquiry form (offline + supabase modes)', html.includes('id="inquiry-form"') && htmlSupabase.includes('research_inquiries')],
  ['author highlighted & AWS branding present', html.includes('<strong class="me">Nafi Ahmed</strong>') && html.includes('AWS Cloud Engineer')],
  ['no undefined/NaN text', !/undefined|NaN|\[object/.test(html)],
  ['balanced section tags', (html.match(/<section/g) || []).length === (html.match(/<\/section>/g) || []).length],
  ['schema defines both tables with RLS', schemaSql.includes('portfolio_documents') && schemaSql.includes('research_inquiries') && schemaSql.includes('enable row level security')],
  ['seed.sql embeds valid JSON matching local data', seedJsonValid]
];

const kpis = [...html.matchAll(/data-count-target="[^"]+"[^>]*>([^<]*)</g)].map(m => m[1]);
console.log('KPI values:', kpis.join(' | '));
console.log('Top tech:', JSON.stringify(app.techFrequency(data.projects).slice(0, 5)));

let failed = 0;
checks.forEach(([name, ok]) => {
  console.log((ok ? 'PASS ' : 'FAIL ') + name);
  if (!ok) failed++;
});
process.exit(failed ? 1 : 0);
