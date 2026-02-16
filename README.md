# Annuities Genius - Technical Process Documentation

**AgentSpace Technical Assessment**
**Candidate:** [Your Name]
**Date:** [Date]

---

## 1. Executive Summary

This document outlines the design, architecture, and implementation decisions for the Annuities Genius quoting platform. The system is designed to replace the existing Annuities Genius tool by providing insurance agents with a fast, intuitive interface to query fixed annuity products and receive accurate quotes.

### Key Deliverables
- **Database Schema** - Normalized design from 244-column Beacon data specification
- **Backend Architecture** - RESTful API with filtering and sorting logic
- **Frontend UI** - Agent-friendly interface with form-based and AI-assisted querying
- **Natural Language Query** - Plain English search capability

### Technology Stack
| Layer | Technology | Rationale |
|-------|------------|-----------|
| Frontend | Next.js 14 + React | Server-side rendering, API routes, industry standard |
| Styling | Tailwind CSS | Rapid development, consistent design |
| Language | TypeScript | Type safety, better maintainability |
| State | React useState | Simple state needs, no external library required |
| API | Next.js API Routes | Co-located with frontend, serverless-ready |

---

## 2. Data Analysis & Schema Design

### 2.1 Source Data Assessment

The Beacon database specification contains **244 columns across 11 tables**:

| Original Table | Columns | Purpose |
|---------------|---------|---------|
| beacon_client_fixed_products | 16 | Core product information |
| beacon_client_fixed_Rates | 83 | Interest rates, surrender charges, contribution bands |
| beacon_client_fixed_companies | 3 | Insurance carrier details |
| beacon_client_fixed_age | 12 | Age eligibility requirements |
| beacon_client_fixed_Contract_Contributions | 44 | Funding type eligibility |
| beacon_client_fixed_Waivers | 28 | Surrender charge waivers |
| beacon_client_fixed_gmwb | 24 | Guaranteed withdrawal benefits |
| beacon_client_fixed_gmab | 10 | Guaranteed accumulation benefits |
| beacon_client_fixed_death_benefits | 7 | Death benefit riders |
| beacon_client_fixed_bonuses | 7 | Premium/interest bonuses |
| beacon_client_fixed_Withdrawals | 5 | Withdrawal rules |

### 2.2 Schema Design Decisions

**Key Insight:** Not all 244 columns are needed for quoting. I identified the **critical fields** for the quote engine:

#### Essential Quote Parameters
1. **Age eligibility** - min/max owner and annuitant ages
2. **Premium bands** - minimum/maximum contribution amounts
3. **Interest rates** - initial rate, guaranteed minimum, effective yield
4. **Term length** - interest rate guarantee period
5. **State availability** - combined_states field
6. **Funding type** - qualified vs non-qualified eligibility
7. **Product status** - active/closed dates

#### Denormalization Strategy
The `rates` table is intentionally denormalized (includes company_name, product_name) for query performance. In a production system with live data, this trade-off reduces JOINs at the cost of data redundancy.

### 2.3 Entity Relationship

```
┌─────────────┐     ┌─────────────┐
│  companies  │────<│  products   │
└─────────────┘     └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│     rates     │  │ contributions │  │    waivers    │
└───────────────┘  └───────────────┘  └───────────────┘
        │
        └──────────> Includes: surrender charges, bonuses,
                     MVA flags, withdrawal rules
```

---

## 3. Backend Architecture

### 3.1 API Design

**Endpoint:** `POST /api/quote`

**Request Payload:**
```typescript
{
  age: number;           // Client age (18-100)
  premium: number;       // Investment amount ($5,000+)
  state: string;         // 2-letter state code
  fundingType: string;   // ira, iraRollover, nonQualified, etc.
  productType?: string;  // MYGA, FIA, Traditional, All
  termYears?: number;    // 3, 5, 7, 10
  sortBy?: string;       // rate, term, company
  sortOrder?: string;    // asc, desc
}
```

**Response:**
```typescript
{
  success: boolean;
  count: number;
  results: QuoteResult[];
}
```

### 3.2 Query Logic Flow

```
Input Parameters
      │
      ▼
┌─────────────────┐
│ Validate Inputs │ → Return 400 if invalid
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Filter Products │
│  • Age check    │
│  • Premium band │
│  • State avail  │
│  • Funding type │
│  • Product type │
│  • Term length  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Sort Results    │
│  • By rate      │
│  • By term      │
│  • By company   │
└────────┬────────┘
         │
         ▼
    Return JSON
```

### 3.3 Natural Language Query Processing

The AI query layer uses pattern matching to extract structured parameters from plain English:

```typescript
// Example: "Show me 5-year MYGAs for 62-year-old with $100K IRA rollover"

Extracted:
- termYears: 5 (pattern: /(\d{1,2})\s*[-]?\s*year/)
- productType: MYGA (pattern: /myga|multi[\s-]?year/)
- age: 62 (pattern: /(\d{2})\s*year[s]?\s*old/)
- premium: 100000 (pattern: /\$\s*([\d,]+)\s*k/)
- fundingType: iraRollover (pattern: /ira\s*rollover/)
```

**Confidence Scoring:** The parser returns a confidence percentage based on how many of the 4 required fields (age, premium, state, fundingType) were successfully extracted.

---

## 4. Frontend Design

### 4.1 User Interface Philosophy

**Target User:** Non-technical insurance agents who need quick, accurate quotes.

**Design Principles:**
1. **Clarity over aesthetics** - Clear labels, obvious inputs
2. **Minimal clicks** - All critical inputs on one screen
3. **Immediate feedback** - Loading states, validation messages
4. **Sortable results** - Agents compare by rate, term, or carrier

### 4.2 Component Architecture

```
App (page.tsx)
├── Header
├── Tab Switcher [Standard Quote | AI Assistant]
├── QuoteForm (when Standard tab active)
│   ├── Age Input
│   ├── Premium Input
│   ├── State Dropdown
│   ├── Funding Type Dropdown
│   ├── Product Type Dropdown
│   ├── Term Length Dropdown
│   └── Submit Button
├── AIQueryChat (when AI tab active)
│   ├── Natural Language Input
│   ├── Example Queries
│   └── Confidence Display
├── ResultsTable
│   ├── Sort Controls
│   ├── Product Rows
│   └── Detail Modal
└── Footer
```

### 4.3 Results Display

Each quote result shows:
- **Primary:** Product name, company, AM Best rating
- **Key Metrics:** Interest rate, term, bonus
- **Features:** MVA, ROP, free withdrawal %, waivers
- **Expandable:** Full surrender schedule, benefit details

---

## 5. Trade-offs & Decisions

### 5.1 Decisions Made

| Decision | Rationale | Alternative Considered |
|----------|-----------|----------------------|
| Next.js over plain React | API routes + SSR in one package | Separate Express backend |
| Mock data vs real DB | Time constraint, demonstrates architecture | SQLite/PostgreSQL |
| Pattern matching for NLQ | No API key needed, fast execution | OpenAI/Claude API |
| Denormalized rates | Query performance for quoting | Fully normalized schema |
| Client-side sorting | Reduces server load, instant UX | Server-side sort |

### 5.2 Production Considerations

If building for production:

1. **Database:** PostgreSQL with proper indexes on product_id, state, rates
2. **Caching:** Redis for rate data (changes daily, not real-time)
3. **AI:** Integrate Claude/OpenAI API for true natural language understanding
4. **Auth:** Add agent authentication and audit logging
5. **Monitoring:** Error tracking, query analytics

---

## 6. File Structure

```
annuities-platform/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── quote/route.ts       # Main quote API
│   │   │   └── ai-query/route.ts    # NLQ API
│   │   ├── page.tsx                 # Main page
│   │   └── layout.tsx               # Root layout
│   ├── components/
│   │   ├── QuoteForm.tsx            # Form inputs
│   │   ├── ResultsTable.tsx         # Results display
│   │   └── AIQueryChat.tsx          # AI interface
│   ├── lib/
│   │   └── queryParser.ts           # NLQ parsing logic
│   ├── data/
│   │   └── mockData.ts              # Sample products
│   └── types/
│       └── annuity.ts               # TypeScript types
├── SCHEMA.md                         # Database design
├── PROCESS_DOC.md                    # This document
└── package.json
```

---

## 7. Testing the System

### Manual Test Cases

1. **Basic Quote:**
   - Age: 62, Premium: $100,000, State: MA, Funding: IRA Rollover
   - Expected: 12+ products, sorted by rate descending

2. **Filtered by Term:**
   - Same as above + Term: 5 years
   - Expected: Only 5-year products returned

3. **Product Type Filter:**
   - Product Type: MYGA
   - Expected: No FIA products in results

4. **AI Query:**
   - Input: "Best 5-year MYGA for 62-year-old with $100K"
   - Expected: Parses age=62, term=5, productType=MYGA, premium=100000

---

## 8. Deployment

### Recommended: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Vercel provides:
- Automatic HTTPS
- Global CDN
- Preview deployments for branches
- Zero-config Next.js support

### Alternative: Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 9. Future Enhancements

1. **Live Data Integration** - Connect to Beacon API when licensed
2. **Comparison Tool** - Side-by-side product comparison
3. **PDF Export** - Generate quote summaries for clients
4. **Rate Alerts** - Notify agents when rates change
5. **Agent Dashboard** - Save quotes, track clients
6. **Advanced AI** - Use LLM for complex queries and recommendations

---

## 10. Conclusion

This implementation demonstrates a complete quoting system architecture that:
- Translates complex insurance data into a usable schema
- Provides multiple query interfaces (form + natural language)
- Delivers a clear, agent-friendly user experience
- Is ready to connect to live data when the Beacon database is licensed

The "dock is built" - when the data ship arrives, we simply point the API at the real database and the system works.
