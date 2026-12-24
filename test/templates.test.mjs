// Checks every template against the public products on Apify.
// Holds the templates, guides and weekly check against Apify's public metadata. Needs the internet; no token, no run.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { CHECKS } from "../scripts/weekly-health-check.mjs";
import { problems } from "./check-input.mjs";

const ROOT = new URL("../", import.meta.url), API = "https://api.apify.com/v2/acts";
const read = (file) => readFileSync(new URL(file, ROOT), "utf8");
const templates = readdirSync(new URL("templates/", ROOT)).map((name) => `templates/${name}`);
const mentions = (text) => [...text.matchAll(/civicdataforge(?:\/|~|--)([a-z0-9]+(?:-[a-z0-9]+)+)/g)].map((match) => match[1]);
const files = ["README.md", "MCP-INTEGRATION-GUIDE.md", "scripts/weekly-health-check.mjs", ...templates];
const listed = [...new Set(files.flatMap((file) => mentions(read(file))))];

const GONE = ["ad-to-offer-tracker", "ai-citation-qa", "bulk-email-verifier-deliverability", "commercial-lease-change-watch", "github-repo-discovery-watch", "google-ads-transparency-all-in", "job-feed-cleanup", "linkedin-ad-change-watch", "mobile-release-incident-feed", "retail-price-stock-watch", "shortform-video-transcript-extractor", "reddit-buying-intent-fast-scraper", "amazon-review-defect-alerts",
  "music-publishing-splits", "rfp-amendment-alerts", "permit-milestone-leads", "us-contractor-license-leads"];

// Products whose address changed. Their form is read by Apify id, so it can be checked before and after the change.
const IDS = { "building-permits-scraper": "18hyegDfTBICzushC", "contractor-license-lookup": "0PasYNnYX2j6a6eaj", "sam-gov-bids-scraper": "dRzaf5qOch8UFqyst" };

// A 404 is an answer. Anything else that is not a success stops the test: "could not check" is never "fine".
async function lookUp(path, get = fetch) {
  let problem;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await get(API + path, { signal: AbortSignal.timeout(30000) });
      if (response.ok) return (await response.json()).data;
      if (response.status === 404) return null;
      problem = `HTTP ${response.status}`;
    } catch (error) {
      problem = error.message;
    }
    if (get === fetch) await new Promise((done) => setTimeout(done, 1500 * (attempt + 1)));
  }
  throw new Error(`Could not check ${path}: ${problem}`);
}

async function notPublic(names, get = fetch) {
  const missing = [];
  for (let i = 0; i < names.length; i += 4) {
    await Promise.all(names.slice(i, i + 4).map(async (name) => {
      const actor = await lookUp(`/civicdataforge~${name}`, get);
      if (actor?.name !== name || actor.isPublic !== true || actor.isDeprecated === true) missing.push(name);
    }));
  }
  return missing.sort();
}

const forms = new Map();
async function live(name) {
  if (!forms.has(name)) {
    const build = await lookUp(`/${IDS[name] ?? `civicdataforge~${name}`}/builds/default`);
    assert.ok(build, `${name} has no public form`);
    // A column counts when the listing names it as a field or shows it in one of its tables.
    const { fields, views } = build.actorDefinition.storages.dataset;
    const output = new Set([...Object.keys(fields.properties), ...Object.values(views ?? {}).flatMap((view) => view.transformation?.fields ?? [])]);
    forms.set(name, { input: JSON.parse(build.inputSchema), output });
  }
  return forms.get(name);
}

// What n8n would send: the plain JSON, or the expression worked out with the values of the Set node before it.
function bodyOf(node, json) {
  const body = node.parameters.jsonBody;
  if (!body.startsWith("=")) return JSON.parse(body);
  return JSON.parse(new Function("$json", `return ${body.slice(1).trim().replace(/^\{\{|\}\}$/g, "")}`)(json));
}
const productOf = (node) => node.parameters.url?.match(/acts\/civicdataforge~([a-z0-9-]+)\//)?.[1];
const setValues = (flow) => Object.fromEntries(flow.nodes.flatMap((node) => node.parameters.assignments?.assignments ?? []).map(({ name, value }) => [name, value]));

// The nodes that get this node's rows, through any If node, until the next request replaces them.
function readers(flow, name) {
  const next = (flow.connections[name]?.main ?? []).flat().map((link) => flow.nodes.find((node) => node.name === link.node));
  return next.flatMap((node) => [node, ...(node.type.endsWith(".if") ? readers(flow, node.name) : [])]);
}
const usedFields = (node) => [...JSON.stringify(node.parameters).matchAll(/\$json\.(\w+)/g)].map((match) => match[1]);

test("control: the public check names a missing or moved product and never passes an unanswered one", async () => {
  const get = async (url) => (url.endsWith("~good") ? { ok: true, json: async () => ({ data: { name: "good", isPublic: true } }) } : { ok: false, status: 404 });
  assert.deepEqual(await notPublic(["good", "missing"], get), ["missing"]);
  await assert.rejects(notPublic(["good"], async () => ({ ok: false, status: 503 })), /Could not check/);
});

test("control: the inputs shipped before this version are refused by the live forms", async () => {
  const sanctions = { queries: [{ reference: "a", entityName: "China Telecom", purpose: "SUPPLIER_ONBOARDING_EVIDENCE" }], maxRecords: 5 };
  assert.equal(problems(sanctions, (await live("cross-border-restricted-party-evidence")).input).length, 4);
  const permits = { city: "chicago", minEstimatedCost: 50000, limit: 50, includeStreet: true };
  assert.equal(problems(permits, (await live("building-permits-scraper")).input).length, 3);
});

test("no file names a product that is gone or had another address", () => {
  assert.deepEqual(files.flatMap((file) => GONE.filter((name) => read(file).includes(name)).map((name) => `${file}: ${name}`)), []);
});

test("the README links every template and nothing else, and the guide lists the same 19 tools three times", () => {
  const linked = [...read("README.md").matchAll(/\]\(\.\/(templates\/[^)]+)\)/g)].map((match) => match[1]).sort();
  assert.deepEqual(linked, [...templates].sort());
  const guide = read("MCP-INTEGRATION-GUIDE.md"), all = [...new Set(mentions(guide))].sort();
  assert.equal(all.length, 19);
  assert.deepEqual([...guide.matchAll(/\| `civicdataforge\/([a-z0-9-]+)` \|/g)].map((match) => match[1]).sort(), all);
  assert.deepEqual(mentions(guide.split("Connect all 19 at once")[1]).filter((name) => name !== "civicdataforge-mcp").sort(), all);
});

test("live: every template sends an input the product's form accepts, and reads columns it returns", async () => {
  let requests = 0;
  for (const file of templates) {
    const flow = JSON.parse(read(file));
    for (const node of flow.nodes.filter(productOf)) {
      const { input, output } = await live(productOf(node));
      assert.deepEqual(problems(bodyOf(node, setValues(flow)), input), [], `${file}: ${node.name}`);
      const wrong = readers(flow, node.name).flatMap(usedFields).filter((field) => !output.has(field));
      assert.deepEqual(wrong, [], `${file}: columns ${node.name} does not return`);
      assert.ok(!JSON.stringify(node).includes("APIFY_TOKEN }}"), `${file}: the token belongs in a credential, not in the address`);
      requests++;
    }
  }
  assert.equal(requests, 4);
});

test("live: every weekly check sends an input the product's form accepts", async () => {
  for (const { slug, input } of CHECKS) assert.deepEqual(problems(input, (await live(slug.split("~")[1])).input), [], slug);
  assert.equal(CHECKS.length, 18);
});

test("live: every listed product is public on Apify at the address given here", async () => {
  assert.deepEqual(await notPublic(listed), []);
});
