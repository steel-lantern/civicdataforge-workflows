/**
 * Automated Weekly Actor Quality Score (AQS) Health-Check Runner
 * Runs 1 small live check on 18 public data products (all in the guide except the evidence gateway),
 * so a changed source is caught early. Runs are charged to the token's Apify account.
 *
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node scripts/weekly-health-check.mjs
 */
import { fileURLToPath } from 'node:url';

export const CHECKS = [
  // Property and permits
  { slug: 'civicdataforge~building-permits-scraper', input: { cities: ['chicago'], maxResults: 3 } },
  { slug: 'civicdataforge~contractor-license-lookup', input: { jurisdictions: ['or_ccb'], tradeKeyword: 'roofing', maxResults: 3 } },
  { slug: 'civicdataforge~property-violations', input: { cities: ['chicago'], status: 'open', maxRows: 5 } },
  { slug: 'civicdataforge~str-permit-registry', input: { outputMode: 'registry_records', cities: ['orlando'], maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~fl-dbpr-vacation-rentals', input: { county: 'Orange', status: 'current', maxRecords: 5 } },

  // Company checks
  { slug: 'civicdataforge~cross-border-restricted-party-evidence', input: { queries: [{ reference: 'aqs-001', name: 'China Telecom Corporation Limited', country: 'CN', reviewDisposition: 'NOT_REVIEWED' }], matchMode: 'fuzzy', minimumScore: 90, maxCandidatesPerQuery: 3 }, check: (d) => d.some((r) => r.screening_decision === 'POTENTIAL_MATCH_REVIEW_REQUIRED') },
  { slug: 'civicdataforge~leie-exclusion-screening', input: { mode: 'filter', state: 'FL', maxRecords: 10 } },
  { slug: 'civicdataforge~india-company-registry', input: { nseSymbols: ['RELIANCE', 'TCS', 'THEJO'], nseBoard: 'all', maxRecords: 10 } },
  { slug: 'civicdataforge~norway-company-evidence', input: { mode: 'lookup', queries: [{ reference: 'aqs-no-001', organisationNumber: '974760673', purpose: 'SUPPLIER_ONBOARDING_EVIDENCE' }], maxRecords: 5 } },
  { slug: 'civicdataforge~epa-echo-facility-compliance', input: { facilityId: '110000367567', nameMatchMode: 'exact', maxCandidates: 3, includeProgramDetails: true, reviewDisposition: 'NOT_REVIEWED' }, check: (d) => d.some((r) => r.decision === 'EVIDENCE_FOUND' && Boolean(r.facility_name)) },

  // Trucking, bids and equipment
  { slug: 'civicdataforge~fmcsa-carrier-authority-leads', input: { companies: 'USDOT 264184' } },
  { slug: 'civicdataforge~sam-gov-bids-scraper', input: { keyword: 'cybersecurity', source: 'contracts', maxResults: 3, watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~used-equipment-sold-comps', input: { targets: [{ targetId: 'archive-fleet-example', make: 'Ford', model: 'F-150', currency: 'CAD', priceBasis: 'reported_sale' }], includeCanadianSurplus: true, asOfDate: '2026-01-01', lookbackDays: 550, minimumComps: 5 }, check: (d) => d.some((r) => r.status === 'supported_range' && Number(r.median) > 1000) },

  // Restaurants, child care and film
  { slug: 'civicdataforge~restaurant-inspection-scores', input: { list: 'inspections', cities: ['chicago'], maxRows: 5 } },
  { slug: 'civicdataforge~multistate-childcare-licensing', input: { states: ['CT'], maxRecords: 10 } },
  { slug: 'civicdataforge~texas-childcare-licensing', input: { county: 'Travis', maxRecords: 5 } },
  { slug: 'civicdataforge~nyc-film-permits', input: { maxRecords: 5 } },
  { slug: 'civicdataforge~la-film-permits', input: { maxRecords: 10 } },
];

async function runOne(c, token) {
  const t0 = Date.now();
  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${c.slug}/run-sync-get-dataset-items?timeout=180`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(c.input),
      }
    );
    const data = res.ok ? await res.json() : null;
    const semanticOk = !c.check || (Array.isArray(data) && c.check(data));
    if (res.ok && Array.isArray(data) && data.length > 0 && semanticOk) {
      console.log(`PASS ${c.slug} | rows=${data.length} | ${Date.now() - t0}ms`);
      return true;
    }
    console.error(`FAIL ${c.slug} | HTTP ${res.status} | rows=${Array.isArray(data) ? data.length : 0} | semanticOk=${semanticOk}`);
    return false;
  } catch (err) {
    console.error(`FAIL ${c.slug} | ${err.message}`);
    return false;
  }
}

async function main() {
  const token = process.env.APIFY_TOKEN;
  if (!token) {
    console.error('Missing APIFY_TOKEN');
    process.exit(1);
  }
  // Run in bounded waves of 4 so all checks finish within the CI timeout
  let pass = 0;
  let fail = 0;
  const CONCURRENCY = 4;
  for (let i = 0; i < CHECKS.length; i += CONCURRENCY) {
    const results = await Promise.all(CHECKS.slice(i, i + CONCURRENCY).map((c) => runOne(c, token)));
    for (const ok of results) {
      if (ok) pass++;
      else fail++;
    }
  }

  console.log(`\nWEEKLY AQS HEALTH SUMMARY: ${pass}/${CHECKS.length} PASSED, ${fail} FAILED`);
  if (fail > 0) process.exitCode = 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
