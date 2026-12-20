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

## 1-Click n8n Templates (`templates/`)
Import any `.json` file directly into n8n (**Workflows → Import from File**) and connect native n8n Credentials:

1. [`01-reddit-buying-intent-to-slack.json`](./templates/01-reddit-buying-intent-to-slack.json) — **Reddit Buying-Intent Lead Radar: Pre-Scored AI Replies, Sheets CRM & Slack** (`$0.90/1k` raw · `+$1.00/1k` deterministic intent classifier before OpenAI runs, server-side `watchlist` dedup + comment-grounded reply drafting + Hot/Warm Sheets logging + `Error Trigger`)
2. [`02-amazon-fba-defect-spike-to-slack.json`](./templates/02-amazon-fba-defect-spike-to-slack.json) — **Weekly Amazon FBA Defect-Spike Early Warning → Slack** (Zero login cookies required; tracks 5★ histogram + aspect pos/neg jumps)
3. [`03-high-ticket-building-permits-10-cities.json`](./templates/03-high-ticket-building-permits-10-cities.json) — **Daily $50k+ US Building Permit Leads (10 Cities) → CRM/Slack** (`$2.00/1k` across NYC, Chicago, LA, Dallas, Austin, Seattle, SF, DC Metro, New Orleans, Cincinnati)
4. [`04-competitor-ads-google-linkedin-spy.json`](./templates/04-competitor-ads-google-linkedin-spy.json) — **Weekly Competitor Ad & Tech-Stack Spy (Google + LinkedIn) → Slack** (`$1.20–$1.50/1k` flat all-in)
5. [`05-daily-new-ats-jobs-5-platforms.json`](./templates/05-daily-new-ats-jobs-5-platforms.json) — **Daily New ATS Tech & Sales Jobs (5 Platforms) → Slack** (`$1.00/1k`, Greenhouse/Lever/Ashby/SmartRecruiters/Workable)

## AI Agent / MCP Setup
See [`MCP-INTEGRATION-GUIDE.md`](./MCP-INTEGRATION-GUIDE.md) for Claude Desktop, Cursor, and n8n AI Agent configs across all 20 MCP-tagged `civicdataforge` Actors.

---
*Built by [Steel Lantern](https://steellantern.com) · [Explore CivicDataForge](https://civicdataforge.steellantern.com).*
