/**
 * Automated Weekly Actor Quality Score (AQS) Health-Check Runner
 * Runs 1 lightweight smoke check on each active flagship public Actor so Success Rate stays 100%,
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
  // Core Government & Regulatory Registry Flagships
  { slug: 'civicdataforge~fl-dbpr-vacation-rentals', input: { county: 'Orange', status: 'current', maxRecords: 5 } },
  { slug: 'civicdataforge~india-company-registry', input: { gleifCins: ['L17110MH1973PLC019786'] } },
  { slug: 'civicdataforge~nyc-film-permits', input: { maxRecords: 5 } },
  { slug: 'civicdataforge~str-permit-registry', input: { outputMode: 'registry_records', cities: ['orlando'], maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~texas-childcare-licensing', input: { county: 'Travis', maxRecords: 5 } },
  { slug: 'civicdataforge~property-violations', input: { cities: ['chicago'], status: 'open', maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~restaurant-inspection-scores', input: { cities: ['chicago'], maxRecordsPerCity: 5 } },
  { slug: 'civicdataforge~permit-milestone-leads', input: { city: 'chicago', limit: 3 } },
  // B2B Intelligence & Utility Flagships
  { slug: 'civicdataforge~google-ads-transparency-all-in', input: { domains: ['hubspot.com'], region: '2840', maxAdsPerTarget: 3 } },
  { slug: 'civicdataforge~linkedin-ad-change-watch', input: { keyword: 'hubspot', maxAds: 3, mode: 'all' } },
  { slug: 'civicdataforge~bulk-email-verifier-deliverability', input: { emails: ['support@apify.com'] } },
  { slug: 'civicdataforge~shortform-video-transcript-extractor', input: { videoUrls: ['https://www.youtube.com/watch?v=jNQXAC9IVRw'] } },
  { slug: 'civicdataforge~job-feed-cleanup', input: { boards: ['greenhouse:stripe'], maxJobsPerBoard: 3 } },
  { slug: 'civicdataforge~mobile-release-incident-feed', input: { appId: 'com.spotify.music', platform: 'android', country: 'us', maxReviews: 20 } },
  { slug: 'civicdataforge~retail-price-stock-watch', input: { productUrls: ['https://www.scrapingcourse.com/ecommerce/product/abominable-hoodie/'], watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~ai-citation-qa', input: { urls: ['https://apify.com/'] } },
  { slug: 'civicdataforge~rfp-amendment-alerts', input: { keyword: 'cybersecurity', maxResults: 3, watchlist: 'aqs-health' } },
];

let pass = 0;
let fail = 0;

for (const c of CHECKS) {
  const t0 = Date.now();
  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${c.slug}/run-sync-get-dataset-items?token=${encodeURIComponent(TOKEN)}&timeout=120`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(c.input),
      }
    );
    const data = res.ok ? await res.json() : null;
    if (res.ok && Array.isArray(data) && data.length > 0) {
      console.log(`PASS ${c.slug} | rows=${data.length} | ${Date.now() - t0}ms`);
      pass++;
    } else {
      console.error(`FAIL ${c.slug} | HTTP ${res.status} | rows=${Array.isArray(data) ? data.length : 0}`);
      fail++;
    }
  } catch (err) {
    console.error(`FAIL ${c.slug} | ${err.message}`);
    fail++;
  }
}

console.log(`\nWEEKLY AQS HEALTH SUMMARY: ${pass}/${CHECKS.length} PASSED, ${fail} FAILED`);
if (fail > 0) process.exit(1);
