# Connect CivicDataForge by Steel Lantern

**Checking a rental permit?** Use the direct connection. **Tracking contract amendments or verifying citations?** Select those two tools on Apify. Start by seeing what your agent can access before you approve a run.

## Public records: connect directly

Add this remote server using Streamable HTTP:

```text
https://civicdataforge.steellantern.com/mcp
```

In Claude, add a [custom remote connector](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). In an editor with remote MCP support, add the URL to its server settings. For n8n, use an MCP client that supports Streamable HTTP. If yours only offers SSE, use the [workflow examples](./README.md) instead of pasting this into an SSE field.

Refresh the tool list. Look for `civicdataforge_free_permit_check`. Discovery and the free permit helper do not require a key. Other tools can require payment and credentials. [Check coverage and plans](https://civicdataforge.steellantern.com/) before running a lookup.

## Research: pick two tools on Apify

Use this URL in a separate remote connection:

```text
https://mcp.apify.com?tools=civicdataforge/ai-citation-qa,civicdataforge/rfp-amendment-alerts
```

1. Sign in to Apify when prompted. If your client requires a bearer token, store it in its private credential settings for **mcp.apify.com**. Never paste it into a shared workflow, prompt or URL.
2. Refresh the tool list. You should see `civicdataforge--ai-citation-qa` and `civicdataforge--rfp-amendment-alerts` alongside Apify's run and storage controls.
3. Try this first: **List the input fields for the citation checker and the amendment tracker. Do not run either tool.** If you see a 401, check your Apify sign-in. If you see only general tools, confirm the URL includes the part after `?tools=`.
4. Open the matching Store page below. Review the inputs, pricing and optional charges. Keep approval on for runs, start with one example and inspect the output before scheduling. Google landing-page audits and Reddit intent classification are separate charge events.

## Pick a different tool

Replace the text after `?tools=` with one or more IDs below, separated by commas. [Apify connection guide](https://docs.apify.com/mcp) · [All CivicDataForge Actors](https://apify.com/civicdataforge)

| Use case | Store page and pricing | Tool ID |
|---|---|---|
| Sales and marketing | [Bulk Email Verifier — DNS, MX & Catch-All Checks](https://apify.com/civicdataforge/bulk-email-verifier-deliverability) | `civicdataforge/bulk-email-verifier-deliverability` |
| Sales and marketing | [Reddit Scraper & Buying Intent Lead Finder](https://apify.com/civicdataforge/reddit-buying-intent-fast-scraper) | `civicdataforge/reddit-buying-intent-fast-scraper` |
| Sales and marketing | [Google Ads Transparency Scraper by Domain or ID](https://apify.com/civicdataforge/google-ads-transparency-all-in) | `civicdataforge/google-ads-transparency-all-in` |
| Sales and marketing | [LinkedIn Ad Library Scraper & Competitor Tracker](https://apify.com/civicdataforge/linkedin-ad-change-watch) | `civicdataforge/linkedin-ad-change-watch` |
| Sales and marketing | [Reels, TikTok & YouTube Shorts Transcript Extractor](https://apify.com/civicdataforge/shortform-video-transcript-extractor) | `civicdataforge/shortform-video-transcript-extractor` |
| Sales and marketing | [Ad Landing Page & Competitor Offer Tracker](https://apify.com/civicdataforge/ad-to-offer-tracker) | `civicdataforge/ad-to-offer-tracker` |
| Retail and apps | [Amazon Review Analyzer & Product Defect Alerts](https://apify.com/civicdataforge/amazon-review-defect-alerts) | `civicdataforge/amazon-review-defect-alerts` |
| Retail and apps | [iOS & Android App Review Alerts by Release](https://apify.com/civicdataforge/mobile-release-incident-feed) | `civicdataforge/mobile-release-incident-feed` |
| Retail and apps | [Shopify, WooCommerce & BigCommerce Price Tracker](https://apify.com/civicdataforge/retail-price-stock-watch) | `civicdataforge/retail-price-stock-watch` |
| Research and business | [US Building Permit Leads — 10 Markets](https://apify.com/civicdataforge/permit-milestone-leads) | `civicdataforge/permit-milestone-leads` |
| Research and business | [ATS Job Scraper — Greenhouse, Lever, Ashby & More](https://apify.com/civicdataforge/job-feed-cleanup) | `civicdataforge/job-feed-cleanup` |
| Research and business | [SAM.gov & Grants.gov RFP and Amendment Tracker](https://apify.com/civicdataforge/rfp-amendment-alerts) | `civicdataforge/rfp-amendment-alerts` |
| Research and business | [AI Citation Checker — Broken Links & Redirects](https://apify.com/civicdataforge/ai-citation-qa) | `civicdataforge/ai-citation-qa` |
| Research and business | [Commercial Lease Listings & Asking Rent Tracker](https://apify.com/civicdataforge/commercial-lease-change-watch) | `civicdataforge/commercial-lease-change-watch` |
| Research and business | [Heavy Equipment Valuation — Comparable Sales](https://apify.com/civicdataforge/used-equipment-sold-comps) | `civicdataforge/used-equipment-sold-comps` |
| Public records | [Florida Vacation Rental Licenses — DBPR Lookup](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals) | `civicdataforge/fl-dbpr-vacation-rentals` |
| Public records | [Restaurant Health Inspection & Violation Lookup](https://apify.com/civicdataforge/restaurant-inspection-scores) | `civicdataforge/restaurant-inspection-scores` |
| Public records | [EPA ECHO Facility Compliance Lookup by FRS ID](https://apify.com/civicdataforge/epa-echo-facility-compliance) | `civicdataforge/epa-echo-facility-compliance` |
| Public records | [US Restricted Party Screening — Consolidated List](https://apify.com/civicdataforge/cross-border-restricted-party-evidence) | `civicdataforge/cross-border-restricted-party-evidence` |
| Public records | [Norway Company Lookup — Brønnøysund Register](https://apify.com/civicdataforge/norway-company-evidence) | `civicdataforge/norway-company-evidence` |

<details>
<summary>Connect all 20 examples at once</summary>

```text
https://mcp.apify.com?tools=civicdataforge/bulk-email-verifier-deliverability,civicdataforge/reddit-buying-intent-fast-scraper,civicdataforge/google-ads-transparency-all-in,civicdataforge/linkedin-ad-change-watch,civicdataforge/shortform-video-transcript-extractor,civicdataforge/ad-to-offer-tracker,civicdataforge/amazon-review-defect-alerts,civicdataforge/mobile-release-incident-feed,civicdataforge/retail-price-stock-watch,civicdataforge/permit-milestone-leads,civicdataforge/job-feed-cleanup,civicdataforge/rfp-amendment-alerts,civicdataforge/ai-citation-qa,civicdataforge/commercial-lease-change-watch,civicdataforge/used-equipment-sold-comps,civicdataforge/fl-dbpr-vacation-rentals,civicdataforge/restaurant-inspection-scores,civicdataforge/epa-echo-facility-compliance,civicdataforge/cross-border-restricted-party-evidence,civicdataforge/norway-company-evidence
```

</details>

On December 20, 2026, the signed-in Apify tool list returned all 20 IDs above. This checks discovery, not paid execution or the availability of each underlying data source.
