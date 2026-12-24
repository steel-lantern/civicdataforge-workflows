# Connect CivicDataForge by Steel Lantern

**Checking a rental permit?** Use the direct connection. **Following government bids or checking trucking companies?** Select those two tools on Apify. Start by seeing what your agent can access before you approve a run.

## Public records: connect directly

Add this remote server using Streamable HTTP:

```text
https://civicdataforge.steellantern.com/mcp
```

In Claude, add a [custom remote connector](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). In an editor with remote MCP support, add the URL to its server settings. For n8n, use an MCP client that supports Streamable HTTP. If yours only offers SSE, use the [workflow examples](./README.md) instead of pasting this into an SSE field.

Refresh the tool list. Look for `civicdataforge_free_permit_check`. Discovery and the free permit helper do not require a key. Other tools can require payment and credentials. [Check coverage and plans](https://civicdataforge.steellantern.com/) before running a lookup.

## Pick two tools on Apify

Use this URL in a separate remote connection:

```text
https://mcp.apify.com?tools=civicdataforge/sam-gov-bids-scraper,civicdataforge/fmcsa-carrier-authority-leads
```

1. Sign in to Apify when prompted. If your client requires a bearer token, store it in its private credential settings for **mcp.apify.com**. Never paste it into a shared workflow, prompt or URL.
2. Refresh the tool list. You should see `civicdataforge--sam-gov-bids-scraper` and `civicdataforge--fmcsa-carrier-authority-leads` alongside Apify's run and storage controls.
3. Try this first: **List the input fields for the bids tool and the carrier tool. Do not run either tool.** If you see a 401, check your Apify sign-in. If you see only general tools, confirm the URL includes the part after `?tools=`.
4. Open the matching Store page below. Review the inputs and the price. Keep approval on for runs, start with one example and inspect the output before scheduling.

## Pick a different tool

Replace the text after `?tools=` with one or more IDs below, separated by commas. [Apify connection guide](https://docs.apify.com/mcp) · [All CivicDataForge Actors](https://apify.com/civicdataforge)

| Use case | Store page and pricing | Tool ID |
|---|---|---|
| Property and permits | [Building Permits Scraper: Contractor Leads with Phone](https://apify.com/civicdataforge/building-permits-scraper) | `civicdataforge/building-permits-scraper` |
| Property and permits | [Contractor License Lookup & Leads: CSLB, FL, TX, WA + 10 States](https://apify.com/civicdataforge/contractor-license-lookup) | `civicdataforge/contractor-license-lookup` |
| Property and permits | [Distressed Property List: Tax Delinquent, Foreclosure, Vacant](https://apify.com/civicdataforge/property-violations) | `civicdataforge/property-violations` |
| Property and permits | [Airbnb Host Leads & Emails: US Rental Owners](https://apify.com/civicdataforge/str-permit-registry) | `civicdataforge/str-permit-registry` |
| Property and permits | [Florida Vacation Rental License Leads: Airbnb Owners (DBPR)](https://apify.com/civicdataforge/fl-dbpr-vacation-rentals) | `civicdataforge/fl-dbpr-vacation-rentals` |
| Company checks | [Sanctions Screening: US, UK, EU & UN Restricted Party Check](https://apify.com/civicdataforge/cross-border-restricted-party-evidence) | `civicdataforge/cross-border-restricted-party-evidence` |
| Company checks | [OIG Exclusion List Check: LEIE and New York Medicaid](https://apify.com/civicdataforge/leie-exclusion-screening) | `civicdataforge/leie-exclusion-screening` |
| Company checks | [India Company Data: MCA Search by Name, CIN, City & Industry](https://apify.com/civicdataforge/india-company-registry) | `civicdataforge/india-company-registry` |
| Company checks | [Norway Company Leads: Brreg Data, Email & Revenue](https://apify.com/civicdataforge/norway-company-evidence) | `civicdataforge/norway-company-evidence` |
| Company checks | [EPA ECHO Scraper: Violations, Penalties & Facilities](https://apify.com/civicdataforge/epa-echo-facility-compliance) | `civicdataforge/epa-echo-facility-compliance` |
| Company checks | [Government Records API and MCP Server for AI Agents](https://apify.com/civicdataforge/civicdataforge-evidence-gateway) | `civicdataforge/civicdataforge-evidence-gateway` |
| Trucking, bids and equipment | [FMCSA Carrier Lookup & Trucking Leads: DOT, MC, Insurance](https://apify.com/civicdataforge/fmcsa-carrier-authority-leads) | `civicdataforge/fmcsa-carrier-authority-leads` |
| Trucking, bids and equipment | [SAM.gov Scraper: Government Contracts, Bids & RFPs by State](https://apify.com/civicdataforge/sam-gov-bids-scraper) | `civicdataforge/sam-gov-bids-scraper` |
| Trucking, bids and equipment | [Used Vehicle & Heavy Equipment Sold Prices (Auction Results)](https://apify.com/civicdataforge/used-equipment-sold-comps) | `civicdataforge/used-equipment-sold-comps` |
| Restaurants, child care and film | [Restaurant Leads: New Openings & Failed Health Inspections](https://apify.com/civicdataforge/restaurant-inspection-scores) | `civicdataforge/restaurant-inspection-scores` |
| Restaurants, child care and film | [Daycare Leads: US Child Care Centers with Phone and Email](https://apify.com/civicdataforge/multistate-childcare-licensing) | `civicdataforge/multistate-childcare-licensing` |
| Restaurants, child care and film | [Texas Childcare & Daycare Leads — Phone, Director, Email (HHSC)](https://apify.com/civicdataforge/texas-childcare-licensing) | `civicdataforge/texas-childcare-licensing` |
| Restaurants, child care and film | [NYC Film Permits by Borough, ZIP and Street](https://apify.com/civicdataforge/nyc-film-permits) | `civicdataforge/nyc-film-permits` |
| Restaurants, child care and film | [West Hollywood Film Permits: TV, Film and Photo Shoots](https://apify.com/civicdataforge/la-film-permits) | `civicdataforge/la-film-permits` |

<details>
<summary>Connect all 19 at once</summary>

```text
https://mcp.apify.com?tools=civicdataforge/building-permits-scraper,civicdataforge/contractor-license-lookup,civicdataforge/property-violations,civicdataforge/str-permit-registry,civicdataforge/fl-dbpr-vacation-rentals,civicdataforge/cross-border-restricted-party-evidence,civicdataforge/leie-exclusion-screening,civicdataforge/india-company-registry,civicdataforge/norway-company-evidence,civicdataforge/epa-echo-facility-compliance,civicdataforge/civicdataforge-evidence-gateway,civicdataforge/fmcsa-carrier-authority-leads,civicdataforge/sam-gov-bids-scraper,civicdataforge/used-equipment-sold-comps,civicdataforge/restaurant-inspection-scores,civicdataforge/multistate-childcare-licensing,civicdataforge/texas-childcare-licensing,civicdataforge/nyc-film-permits,civicdataforge/la-film-permits
```

</details>

A client that only supports local (stdio) servers can use the [CivicDataForge connector](https://github.com/steel-lantern/civicdataforge-mcp), which has the same 19 tools.
