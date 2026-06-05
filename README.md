# Klaviyo Deliverability Risk Router

Klaviyo Deliverability Risk Router is a Kinetic Gain platform-signal repo for **Klaviyo**. It turns synthetic lifecycle revenue governance signals into a board-ready view of exposure, savings, investment priority, and the story leaders can tell.

## Board question

> Where are Klaviyo sends creating revenue risk through consent, suppression, or deliverability drift?

## What it scores

- **Suppression list mismatch** — consent; owner: Lifecycle marketing; next action: Reconcile suppression source before next campaign
- **High-frequency segment fatigue** — deliverability; owner: CRM lead; next action: Throttle sends and split recovery audience
- **Flow revenue attribution gap** — measurement; owner: Revenue ops; next action: Bind UTM and flow IDs to campaign ledger

## Run locally

`ash
npm test
npm start
npm start -- --json
`

## Example output

`	ext
# Klaviyo Deliverability Risk Router
Klaviyo: watch posture, risk score from synthetic signals, recoverable or protected value surfaced for executive review.
`

## Data posture

This repo uses synthetic demonstration data only. It does not connect to live Klaviyo tenants, export customer records, or store credentials.

## Portfolio connection

- Platform signal: $(System.Collections.Hashtable.Platform)
- Domain: $(System.Collections.Hashtable.Domain)
- Live surface family: [https://klaviyo.kineticgain.com/](https://klaviyo.kineticgain.com/)
- Apex: [https://kineticgain.com/](https://kineticgain.com/)
- Portfolio: [https://portfolio.kineticgain.com/](https://portfolio.kineticgain.com/)
