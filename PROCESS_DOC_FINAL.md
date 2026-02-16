# Annuities Genius - Process Document

**AgentSpace Technical Assessment**

---

## 1. Approach & Data Analysis

I started by examining the Beacon database specification—244 columns across 11 tables. Rather than treating all fields equally, I focused on identifying what's essential for a **quoting engine**.

**My analysis process:**
- Mapped each table to a user action (e.g., "What can a 62-year-old buy?" → age table)
- Identified the critical quote parameters: age eligibility, premium bands, interest rates, state availability, funding type, product status
- Noted that the `rates` table contains 83 columns but only ~15 are needed for core quoting
- Recognized that state availability and funding type are the primary filters agents use

**Key insight:** The Beacon data is designed for comprehensive product documentation, but quoting only needs a subset. I extracted the minimum viable fields to keep queries fast and the UI simple.

---

## 2. Schema & Architecture Decisions

**Schema Design:**

| Table | Purpose | Key Fields |
|-------|---------|------------|
| products | Core product info | id, name, company, status, dates |
| rates | Interest rates & terms | initial_rate, term_years, surrender_charges, state_availability |
| age_requirements | Eligibility rules | min/max ages for owner/annuitant |
| contributions | Funding eligibility | IRA, 401k, non-qualified flags |
| waivers | Surrender waivers | death, nursing_home, terminal_illness |

**Why this structure:**
- **Denormalized rates table** — Includes company_name and product_name directly. Trades storage for query speed since quoting is read-heavy.
- **Separate age/contributions tables** — These are product-level rules, not rate-level. Keeps the rates table focused on what changes (rates, terms).
- **State as a string field** — Combined states stored as comma-separated values for simple LIKE queries. In production, I'd use a junction table.

**API Design:**
- Single `POST /api/quote` endpoint accepts all filter parameters
- Returns sorted results with all display fields (no additional queries needed)
- Validation rejects invalid age (<18, >100) and premium (<$5,000) upfront

---

## 3. AI Usage & What Worked

**How I used AI (Claude):**
- Schema design — Fed the CSV spec to understand field relationships
- TypeScript types — Generated interfaces matching the data structure
- Pattern matching — Built regex patterns for natural language parsing
- Boilerplate — Component scaffolding, API route structure

**The Natural Language Query feature:**
- Built a pattern-based parser that extracts: age, premium, state, funding type, product type, term
- Example: *"5-year MYGA for 62-year-old with $100K IRA rollover"* → `{age: 62, premium: 100000, termYears: 5, productType: 'MYGA', fundingType: 'iraRollover'}`
- Returns a confidence score based on how many fields were extracted
- Works without an API key — production version would use Claude/OpenAI for better understanding

**What worked well:**
- AI accelerated the boring parts (types, validation, boilerplate)
- Pattern matching handles 80% of natural queries accurately
- Example queries help users understand what's possible

---

## 4. What I'd Do With More Time

**Immediate improvements:**
- **Real database** — PostgreSQL with proper indexes on product_id, state, rate columns
- **True NLQ** — Integrate Claude API for complex queries like "What's the best option for someone who might need nursing home care?"
- **Comparison view** — Side-by-side product comparison (agents requested this in the Loom)

**Production features:**
- **Authentication** — Agent login, saved quotes, client management
- **Rate caching** — Redis cache since rates update daily, not real-time
- **PDF export** — Generate quote summaries for client presentations
- **Audit logging** — Track which products agents quote for compliance

**Data enhancements:**
- **Historical rates** — Show rate trends over time
- **Carrier ratings integration** — Pull live AM Best ratings
- **State-specific rules** — Handle NY/CA special requirements

---

**Deployed App:** https://final-annuities-platform.vercel.app/
**Source Code:** https://github.com/SathmanGazi/annuities-platform
