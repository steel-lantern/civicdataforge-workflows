# CivicDataForge Workflows & Apify MCP Starter Pack

Start with one source record before you connect a CRM. These integration examples are free to read and import. Hosted Actors and connected services can charge for use.

## Which property records should I open first?

| Question | Run this starter | What to check before acting |
| --- | --- | --- |
| Where has a permit just been issued? | [Permit Milestones](https://apify.com/civicdataforge/permit-milestone-leads) | Open `evidenceUrl` and check the issue date and scope. Keep `eventId` as the unique key so a second import won't create another task for the same event. |
| Which buildings have outstanding issues? | [Property Violations](https://apify.com/civicdataforge/property-violations) | Filter to `OPEN`, group by address and retain each `violation_id`. Follow `source_url` before making a decision. Multiple violations can belong to one building. |
| Is there a short-term rental record for this address? | [STR Permit Registry](https://apify.com/civicdataforge/str-permit-registry) | Compare the address and jurisdiction against the source. A match is evidence of a record, not a legal determination. No match does not establish that no permit is required. |

**Try it without credentials for a CRM.** Open one Actor, check the prefilled input and current price, then run it once. Export the dataset as CSV. Open one source link and compare it with the row before connecting automation.

In our December 15, 2026 starter tests we saw 13 distinct Brooklyn permit events, 10 open Chicago violation records and one Orlando registry match. These are separate searches, not a single joined list. Counts change with the sources; none of these results establishes purchase intent.

## Choose an n8n workflow
Use **Workflows → Import from File**. Leave scheduling off while you test with a private destination. Check each Actor’s current price before the first execution.

- **01** uses saved n8n credentials for Apify, OpenAI, Google Sheets and Slack.
- **02–05** expect a self-hosted instance with access to `APIFY_TOKEN` and `SLACK_WEBHOOK_URL` (use `CRM_OR_SLACK_WEBHOOK_URL` instead for 03). The supplied Apify requests use a token query parameter. For safer setup, remove that parameter and connect an n8n Header Auth credential with the name `Authorization` and value `Bearer YOUR_APIFY_TOKEN`. Do not save secrets in shared exports.
- If your instance blocks environment variables, keep that protection on. Use saved credentials and replace the delivery step with a connected Slack or CRM node. Test one record before scheduling.

1. [`01-reddit-buying-intent-to-slack.json`](./templates/01-reddit-buying-intent-to-slack.json) — **Reddit Buying-Intent Lead Radar: Pre-Scored AI Replies, Sheets CRM & Slack** (`$0.90/1k` raw · `+$1.00/1k` deterministic intent classifier before OpenAI runs, server-side `watchlist` dedup + comment-grounded reply drafting + Hot/Warm Sheets logging + `Error Trigger`)
2. [`02-amazon-fba-defect-spike-to-slack.json`](./templates/02-amazon-fba-defect-spike-to-slack.json) — **Weekly Amazon FBA Defect-Spike Early Warning → Slack** (Zero login cookies required; tracks 5★ histogram + aspect pos/neg jumps)
3. [`03-high-ticket-building-permits-10-cities.json`](./templates/03-high-ticket-building-permits-10-cities.json) — **Daily $50k+ US Building Permit Leads (Chicago example) → CRM/Slack** (`$2.00` per 1,000 returned rows; one city per request)
4. [Google and LinkedIn ad alerts](./templates/04-competitor-ads-google-linkedin-spy.json) — Every Monday, run both sources and send one Slack message per returned item. The [Google Actor](https://apify.com/civicdataforge/google-ads-transparency-all-in) also charges separately for landing-page audits. This example enables them; set `auditLandingPage` to `false` to skip them. [LinkedIn pricing](https://apify.com/civicdataforge/linkedin-ad-change-watch) is separate.
5. [`05-daily-new-ats-jobs-5-platforms.json`](./templates/05-daily-new-ats-jobs-5-platforms.json) — **Daily ATS Job Alerts (three example boards) → Slack** (`$1.00/1k`, Greenhouse, Ashby and Lever)
6. [`06-india-company-kyb-verification-to-slack.json`](./templates/06-india-company-kyb-verification-to-slack.json) — **India Company KYB Verification (3.73M MCA + GLEIF + NSE) → Slack** (Zero third-party API key; uses safe n8n Header Auth + `Error Trigger`)
7. [`07-supplier-sanctions-and-epa-screening.json`](./templates/07-supplier-sanctions-and-epa-screening.json) — **Supplier Due Diligence: US Restricted-Party Screening (ITA CSL) + EPA Facility Compliance → Compliance Alert** (Parallel federal checks, explicit review boundaries, Header Auth + `Error Trigger`)
8. [`08-bulk-email-hygiene-dns-dmarc-audit.json`](./templates/08-bulk-email-hygiene-dns-dmarc-audit.json) — **CRM Lead List Hygiene: Bulk MX, SPF & DMARC Audit → Clean vs Suppressed** (`$0.65/1k`, `$0` for duplicates/syntax junk, Header Auth + `Error Trigger`)

## Inspect Live 5-Row Previews Before Running
Browse all 30 commercial products and open capped live `REPORT.html` executive briefs and `LEADS-READY.csv` downloads at **[civicdataforge.steellantern.com/data-shop](https://civicdataforge.steellantern.com/data-shop)**.

## AI Agent / MCP Setup
See [`MCP-INTEGRATION-GUIDE.md`](./MCP-INTEGRATION-GUIDE.md) for Claude Desktop, Cursor, and n8n AI Agent configs for selected `civicdataforge` Actors.

---
*Built by [Steel Lantern](https://steellantern.com) · [Explore CivicDataForge](https://civicdataforge.steellantern.com).*
