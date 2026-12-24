# CivicDataForge Workflows & Apify MCP Starter Pack

Start with one source record before you connect a CRM. These integration examples are free to read and import. Hosted Actors and connected services can charge for use.

## Which property records should I open first?

| Question | Run this starter | What to check before acting |
| --- | --- | --- |
| Where has a permit just been issued? | [Building permits](https://apify.com/civicdataforge/building-permits-scraper) | Open `sourcePage` and check the issue date and the work. Use city and `permitId` together as the unique key so a second import won't create another task for the same permit. |
| Which buildings have outstanding issues? | [Property violations](https://apify.com/civicdataforge/property-violations) | Choose open violations and group by address. Follow the source link before making a decision. Multiple violations can belong to one building. |
| Is there a short-term rental record for this address? | [STR permit registry](https://apify.com/civicdataforge/str-permit-registry) | Choose address evidence. Compare the address and jurisdiction against the source. A match is evidence of a record, not a legal determination. No match does not establish that no permit is required. |

**Try it without credentials for a CRM.** Open one Actor, check the prefilled input and current price, then run it once. Export the dataset as CSV. Open one source link and compare it with the row before connecting automation.

## Choose an n8n workflow

Use **Workflows → Import from File**. Leave scheduling off while you test with a private destination. Check each Actor’s current price before the first execution.

- Every workflow calls Apify with an n8n **Header Auth** credential: name `Authorization`, value `Bearer YOUR_APIFY_TOKEN`. Do not save secrets in shared exports.
- The Slack steps read `SLACK_WEBHOOK_URL` from the n8n environment. If your instance blocks environment variables, keep that protection on and replace the delivery step with a connected Slack or CRM node. Test one record before scheduling.

1. [`03-building-permit-leads.json`](./templates/03-building-permit-leads.json): every morning, new building permits worth $50,000 or more (Chicago in the example) to Slack or your CRM. You only get, and pay for, permits the list has not given you before.
2. [`06-india-company-kyb-verification-to-slack.json`](./templates/06-india-company-kyb-verification-to-slack.json): look up an Indian company in the MCA register and post its status to Slack. No other API key is needed.
3. [`07-supplier-sanctions-and-epa-screening.json`](./templates/07-supplier-sanctions-and-epa-screening.json): check a supplier against the US, UK, EU and UN sanctions lists and one facility in EPA records. Everything except a clear "No match found" goes to a person.

## Check the templates

```sh
node --test test/*.test.mjs
```

The tests hold every template against the live Apify input forms and fail when a product named here is not public. They need the internet, but no token, and they start no run.

## See sample results first

The [CivicDataForge site](https://civicdataforge.steellantern.com/#records) has a page for each record product with real rows and its price.

## AI Agent / MCP Setup

See [`MCP-INTEGRATION-GUIDE.md`](./MCP-INTEGRATION-GUIDE.md) to connect Claude, an editor or n8n to the 19 CivicDataForge tools.

---
*Built by [Steel Lantern](https://steellantern.com) · [Explore CivicDataForge](https://civicdataforge.steellantern.com).*
