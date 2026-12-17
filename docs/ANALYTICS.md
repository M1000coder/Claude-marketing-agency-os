# Analytics CSV, Diagnosis and Forecasting

## CSV import

The app imports CSV locally in the browser. No analytics file is uploaded by this project.

Recognised columns and aliases:

| Field | Accepted headers |
|---|---|
| date | date, day, week, month |
| channel | channel, source, medium, platform, network |
| campaign | campaign, campaign name, ad group, adset |
| spend | spend, cost, amount spent, media cost |
| impressions | impressions, impr., views |
| clicks | clicks, link clicks |
| visitors | visitors, sessions, users, landing page views |
| leads | leads, signups, registrations, conversions |
| qualified | qualified, mql, sql, qualified leads |
| customers | customers, purchases, orders, sales, paid customers |
| revenue | revenue, sales value, purchase value, conversion value |

Quoted cells, commas inside quotes, semicolon separators, currency symbols and percentages are handled. Check totals against the source platform before deciding: attribution windows, deduplication, refunds, taxes and offline conversions can differ.

Example:

```csv
date,channel,campaign,spend,impressions,clicks,visitors,leads,qualified,customers,revenue
2026-01-01,Search,Launch,1200,40000,1600,1400,140,70,21,6300
2026-01-01,Social,Launch,900,90000,900,760,45,12,3,900
```

## Funnel diagnosis

The diagnosis uses transparent warning thresholds, not universal benchmarks:

- CTR below 0.5%: inspect audience, hook and offer match.
- Visitor-to-lead below 2%: inspect landing clarity, proof, total cost, form friction and mobile speed.
- Lead-to-qualified below 25%: inspect targeting and qualification.
- Qualified-to-customer below 15%: inspect objections, price, proof, response time and follow-up.
- ROAS below 1: pause scaling and inspect margin, attribution and incrementality.

Always segment by channel, campaign, device, geography, new/returning and cohort before acting. Averages hide mix effects.

## Measurement ladder

1. Platform attribution for fast operational signals.
2. First-party funnel/CRM data for lead quality and revenue.
3. Experiments or holdouts for causal lift where feasible.
4. Marketing mix modelling only with enough history, variation and expertise.

Do not treat last-click or platform-reported conversions as proof of incremental impact.

## Forecasting

Forecasts combine monthly visitors, visitor-to-customer conversion, monthly revenue per customer, CAC, retention, gross margin and traffic growth. Conservative/base/upside scenarios change those assumptions explicitly.

Forecasts are arithmetic scenarios, not promises. Replace assumptions with cohort evidence, include refunds/churn/capacity, and update after each experiment.
