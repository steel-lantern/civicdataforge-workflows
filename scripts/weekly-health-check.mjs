/**
 * Automated Weekly Actor Quality Score (AQS) Health-Check Runner
 * Runs 1 lightweight live smoke check on all 28 public commercial Actors so Success Rate stays 100%,
 * lastRunStartedAt stays fresh, and upstream source shifts are caught immediately.
 *
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node scripts/weekly-health-check.mjs
 */

const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
  console.error('Missing APIFY_TOKEN');
  process.exit(1);
}

const CHECKS = [
  // Tier-1 Flagship Public Commercial Actors (10 public; fmcsa & us-contractor added once published)
  { slug: 'civicdataforge~india-company-registry', input: { nseSymbols: ['RELIANCE', 'TCS', 'THEJO'], nseBoard: 'all', maxRecords: 10 } },
  { slug: 'civicdataforge~fl-dbpr-vacation-rentals', input: { county: 'Orange', status: 'current', maxRecords: 5 } },
  { slug: 'civicdataforge~nyc-film-permits', input: { maxRecords: 5 } },
  { slug: 'civicdataforge~str-permit-registry', input: { outputMode: 'registry_records', cities: ['orlando'], maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~texas-childcare-licensing', input: { county: 'Travis', maxRecords: 5 } },
  { slug: 'civicdataforge~restaurant-inspection-scores', input: { cities: ['chicago'], maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~property-violations', input: { cities: ['chicago'], status: 'open', maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~permit-milestone-leads', input: { city: 'chicago', limit: 3 } },
  { slug: 'civicdataforge~google-ads-transparency-all-in', input: { domains: ['hubspot.com'], region: '2840', maxAdsPerTarget: 3 } },
  { slug: 'civicdataforge~bulk-email-verifier-deliverability', input: { emails: ['support@apify.com'] } },

  // Tier-2 Public Commercial & Compliance Actors (18)
  { slug: 'civicdataforge~music-publishing-splits', input: { title: 'Shape of You', exact: false, maxWorks: 3 } },
  { slug: 'civicdataforge~cross-border-restricted-party-evidence', input: { queries: [{ reference: 'aqs-001', name: 'China Telecom Corporation Limited', country: 'CN', reviewDisposition: 'NOT_REVIEWED' }], matchMode: 'fuzzy', minimumScore: 90, maxCandidatesPerQuery: 3 }, check: (d) => d.some((r) => r.screening_decision === 'POTENTIAL_MATCH_REVIEW_REQUIRED') },
  { slug: 'civicdataforge~epa-echo-facility-compliance', input: { facilityId: '110000367567', nameMatchMode: 'exact', maxCandidates: 3, includeProgramDetails: true, reviewDisposition: 'NOT_REVIEWED' }, check: (d) => d.some((r) => r.decision === 'EVIDENCE_FOUND' && Boolean(r.facility_name)) },
  { slug: 'civicdataforge~norway-company-evidence', input: { mode: 'lookup', queries: [{ reference: 'aqs-no-001', organisationNumber: '974760673', purpose: 'SUPPLIER_ONBOARDING_EVIDENCE' }], maxRecords: 5 } },
  { slug: 'civicdataforge~leie-exclusion-screening', input: { mode: 'filter', state: 'FL', maxRecords: 10 } },
  { slug: 'civicdataforge~la-film-permits', input: { maxRecords: 10 } },
  { slug: 'civicdataforge~multistate-childcare-licensing', input: { states: ['CT'], includeInspections: false, maxRecordsPerState: 10 } },
  { slug: 'civicdataforge~linkedin-ad-change-watch', input: { keyword: 'hubspot', maxAds: 3, mode: 'all', enrichLandingPage: false, proxyConfiguration: { useApifyProxy: true, apifyProxyGroups: ['RESIDENTIAL'] } } },
  { slug: 'civicdataforge~rfp-amendment-alerts', input: { keyword: 'cybersecurity', maxResults: 3, watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~commercial-lease-change-watch', input: { state: 'NY', limit: 10, watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~mobile-release-incident-feed', input: { appId: 'com.spotify.music', platform: 'android', country: 'us', maxReviews: 20 } },
  { slug: 'civicdataforge~job-feed-cleanup', input: { boards: ['greenhouse:stripe'], maxJobsPerBoard: 3, onlyNewSinceLastRun: false, watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~shortform-video-transcript-extractor', input: { videoUrls: ['https://www.youtube.com/watch?v=jNQXAC9IVRw'], preferredLanguages: ['en'], includeTimestamps: true, extractHookAndCta: true } },
  { slug: 'civicdataforge~ad-to-offer-tracker', input: { landingUrls: ['https://www.scrapingcourse.com/ecommerce/product/abominable-hoodie/'], watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~used-equipment-sold-comps', input: { targets: [{ targetId: 'archive-fleet-example', make: 'Ford', model: 'F-150', currency: 'CAD', priceBasis: 'reported_sale' }], includeCanadianSurplus: true, asOfDate: '2026-01-01', lookbackDays: 550, minimumComps: 5 }, check: (d) => d.some((r) => r.status === 'supported_range' && Number(r.median) > 1000) },
  { slug: 'civicdataforge~retail-price-stock-watch', input: { productUrls: ['https://www.scrapingcourse.com/ecommerce/product/abominable-hoodie/'], watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~ai-citation-qa', input: { urls: ['https://apify.com/'] } },
  { slug: 'civicdataforge~github-repo-discovery-watch', input: { query: 'symbolic regression', preset: 'all-public', minStars: 0, maxResults: 5, licenseMode: 'preset', forkMode: 'preset', archiveMode: 'preset' } },
];

async function runOne(c) {
  const t0 = Date.now();
  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${c.slug}/run-sync-get-dataset-items?token=${encodeURIComponent(TOKEN)}&timeout=180`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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

// Run in bounded waves of 4 so all 28 finish quickly within CI timeout
let pass = 0;
let fail = 0;
const CONCURRENCY = 4;
for (let i = 0; i < CHECKS.length; i += CONCURRENCY) {
  const wave = CHECKS.slice(i, i + CONCURRENCY);
  const results = await Promise.all(wave.map(runOne));
  for (const ok of results) {
    if (ok) pass++;
    else fail++;
  }
}

console.log(`\nWEEKLY AQS HEALTH SUMMARY: ${pass}/${CHECKS.length} PASSED, ${fail} FAILED`);
if (fail > 0) process.exitCode = 1;
