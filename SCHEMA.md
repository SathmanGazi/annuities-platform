# Annuities Quoting Platform - Database Schema Design

## Overview
This schema is derived from the Beacon fixed annuity database (244 columns across 11 tables).
Focused on the essential fields needed for a quoting engine.

---

## Core Tables

### 1. companies
Primary table for insurance carriers.

| Column | Type | Description |
|--------|------|-------------|
| company_id | INT PK | Beacon company identifier |
| company_name | VARCHAR | Name of insurance carrier |

---

### 2. products
Core product information - the main entity.

| Column | Type | Description |
|--------|------|-------------|
| product_id | INT PK | Unique product identifier |
| company_id | INT FK | Links to companies |
| name | VARCHAR | Product name |
| premium_type | VARCHAR | "Single" or "Flexible" |
| inception_date | DATE | When product became available |
| closed_date | DATE | When product closed (null = active) |
| free_look_period | INT | Days to cancel for full refund |
| guaranteed_principal | BOOL | Principal protection flag |
| has_participation | BOOL | Index participation available |
| rating_am_best | VARCHAR | AM Best financial rating |
| has_riders | BOOL | Has associated benefits/riders |
| proprietary | BOOL | Restricted distribution |

---

### 3. product_age_requirements
Age eligibility rules per product.

| Column | Type | Description |
|--------|------|-------------|
| age_id | INT PK | Age record identifier |
| product_id | INT FK | Links to products |
| min_annuitant_nq | INT | Min annuitant age (non-qualified) |
| min_annuitant_q | INT | Min annuitant age (qualified) |
| min_owner_nq | INT | Min owner age (non-qualified) |
| min_owner_q | INT | Min owner age (qualified) |
| max_annuitant_nq | INT | Max annuitant age (non-qualified) |
| max_annuitant_q | INT | Max annuitant age (qualified) |
| max_owner_nq | INT | Max owner age (non-qualified) |
| max_owner_q | INT | Max owner age (qualified) |

---

### 4. rates
**Most critical table** - Interest rates, surrender schedules, contribution bands.

| Column | Type | Description |
|--------|------|-------------|
| unique_id | VARCHAR PK | Composite unique identifier |
| product_id | INT FK | Links to products |
| company_name | VARCHAR | Carrier name (denormalized) |
| product_name | VARCHAR | Product name (denormalized) |
| product_type | VARCHAR | "Certificate" or "Standard" |
| interest_type | VARCHAR | "Multi-Year Guaranteed" or "Standard" |
| interest_term_years | INT | Rate guarantee period in years |
| surrender_years | INT | Surrender charge period |
| **Contribution Bands** |
| minimum_contribution | MONEY | Min premium for this rate |
| maximum_contribution | MONEY | Max premium (99 = unlimited) |
| band_description | VARCHAR | Band description |
| **Rates** |
| initial_rate | DECIMAL | Initial offered interest rate |
| min_guaranteed_rate | DECIMAL | Floor rate |
| rate_begin_date | DATE | Rate effective date |
| rate_end_date | DATE | Rate expiration |
| min_effective_rate | DECIMAL | Guaranteed yield to surrender |
| **Bonuses** |
| bonus_percent | DECIMAL | Bonus percentage |
| bonus_type | VARCHAR | "Interest", "Premium", "Step Rate" |
| bonus_length_years | INT | Bonus duration |
| **Withdrawals** |
| annual_free_percent | DECIMAL | Annual penalty-free withdrawal % |
| annual_free_currency | MONEY | Annual penalty-free withdrawal $ |
| cumulative_free | BOOL | Unused free amounts carry over |
| interest_only | BOOL | Can withdraw interest only |
| **Surrender Charges (YR1-YR20)** |
| yr1 - yr20 | DECIMAL | Surrender charge by year |
| **MVA & Features** |
| contract_mva | BOOL | Has market value adjustment |
| mva_applies | BOOL | MVA applies to this rate |
| bailout_rate | DECIMAL | Bailout rate threshold |
| return_of_premium | BOOL | ROP option available |
| fee_based | BOOL | Fee-based option available |
| **State Availability** |
| combined_states | VARCHAR | States where available |
| qualified | VARCHAR | Available for qualified funds |
| restricted | BOOL | Proprietary/restricted |

---

### 5. contributions
Funding type eligibility per product.

| Column | Type | Description |
|--------|------|-------------|
| contrib_id | INT PK | Contribution record ID |
| product_id | INT FK | Links to products |
| **Funding Types (BOOL)** |
| ira | BOOL | IRA eligible |
| ira_rollover | BOOL | IRA rollover eligible |
| ira_transfer | BOOL | IRA transfer eligible |
| roth_ira | BOOL | Roth IRA eligible |
| 401k | BOOL | 401(k) eligible |
| 401a | BOOL | 401(a) eligible |
| 403b | BOOL | 403(b) eligible |
| 457 | BOOL | 457(b) eligible |
| sep_ira | BOOL | SEP IRA eligible |
| simple_ira | BOOL | SIMPLE IRA eligible |
| keogh | BOOL | Keogh eligible |
| pension | BOOL | Pension eligible |
| profit_sharing | BOOL | Profit sharing eligible |
| non_qualified | BOOL | Non-qualified eligible |
| **Limits** |
| min_initial_nq | MONEY | Min initial (non-qualified) |
| min_initial_q | MONEY | Min initial (qualified) |
| max_initial | MONEY | Max initial contribution |
| min_additional_nq | MONEY | Min additional (non-qualified) |
| min_additional_q | MONEY | Min additional (qualified) |
| max_additional | MONEY | Max additional contribution |

---

### 6. waivers
Surrender charge waivers per product.

| Column | Type | Description |
|--------|------|-------------|
| waiver_id | INT PK | Waiver record ID |
| product_id | INT FK | Links to products |
| **Waiver Types (BOOL + Description)** |
| death | BOOL | Death waiver |
| death_desc | TEXT | Death waiver details |
| disability | BOOL | Disability waiver |
| disability_desc | TEXT | |
| terminal_illness | BOOL | Terminal illness waiver |
| terminal_desc | TEXT | |
| nursing_home | BOOL | Nursing home waiver |
| nursing_desc | TEXT | |
| hospital | BOOL | Hospitalization waiver |
| hospital_desc | TEXT | |
| unemployment | BOOL | Unemployment waiver |
| unemployment_desc | TEXT | |
| annuitization | BOOL | Annuitization waiver |
| annuitization_desc | TEXT | |
| bailout | BOOL | Bailout waiver |
| bailout_desc | TEXT | |
| extended_care | BOOL | Extended care waiver |
| extended_care_desc | TEXT | |
| adl | BOOL | Activities of daily living |
| adl_desc | TEXT | |

---

### 7. gmwb (Guaranteed Minimum Withdrawal Benefit)
Income rider details.

| Column | Type | Description |
|--------|------|-------------|
| gmwb_id | INT PK | GMWB identifier |
| product_id | INT FK | Links to products |
| name | VARCHAR | Rider name |
| type | INT | 1=Optional, 2=Mandatory |
| introduction_date | DATE | When rider became available |
| closed_date | DATE | When rider closed |
| waiting_period | DECIMAL | Years before exercise |
| waiting_term | VARCHAR | "Age" or "Contract Years" |
| rollup_percentage | DECIMAL | Annual rollup % |
| max_rollup_years | INT | Max years for rollup |
| is_compound | VARCHAR | Simple or compound |
| min_age | INT | Min election age |
| max_age | INT | Max election age |
| benefit_description | TEXT | Full benefit description |
| partial_withdrawals | TEXT | Impact on benefit base |
| rmd_impact | TEXT | RMD handling |

---

### 8. death_benefits
Death benefit riders.

| Column | Type | Description |
|--------|------|-------------|
| benefit_id | INT PK | Benefit identifier |
| product_id | INT FK | Links to products |
| name | VARCHAR | Benefit name |
| sequence | INT | Display order |
| subsequent_premium | TEXT | Impact of additional premiums |
| partial_withdrawals | TEXT | Impact of withdrawals |

---

### 9. bonuses
Premium/interest bonuses.

| Column | Type | Description |
|--------|------|-------------|
| bonus_id | INT PK | Bonus identifier |
| product_id | INT FK | Links to products |
| name | VARCHAR | Bonus name |
| sequence | INT | Display order |
| inception_date | DATE | When bonus started |
| closed_date | DATE | When bonus ended |

---

## Key Relationships

```
companies (1) ──── (many) products
products  (1) ──── (many) rates
products  (1) ──── (1)    product_age_requirements
products  (1) ──── (1)    contributions
products  (1) ──── (1)    waivers
products  (1) ──── (many) gmwb
products  (1) ──── (many) death_benefits
products  (1) ──── (many) bonuses
```

---

## Quote Engine Flow

### Inputs
1. **Age** (owner and/or annuitant)
2. **Premium** (investment amount)
3. **State** (for availability filtering)
4. **Funding Type** (IRA, 401k, non-qualified, etc.)
5. **Product Type** (MYGA, FIA, Traditional)
6. **Term Preference** (3yr, 5yr, 7yr, 10yr)

### Query Logic
```sql
SELECT r.*, p.*, c.company_name
FROM rates r
JOIN products p ON r.product_id = p.product_id
JOIN companies c ON p.company_id = c.company_id
JOIN product_age_requirements a ON p.product_id = a.product_id
JOIN contributions con ON p.product_id = con.product_id
WHERE
  -- Age eligibility
  a.min_owner_nq <= :age AND a.max_owner_nq >= :age
  -- Premium in band
  AND r.minimum_contribution <= :premium
  AND (r.maximum_contribution >= :premium OR r.maximum_contribution = 99999999)
  -- State availability
  AND r.combined_states LIKE '%:state%'
  -- Funding type
  AND con.:funding_type = true
  -- Product active
  AND (p.closed_date IS NULL OR p.closed_date > CURRENT_DATE)
  AND (r.rate_end_date IS NULL OR r.rate_end_date > CURRENT_DATE)
ORDER BY r.initial_rate DESC;
```

---

## Product Types

| Type | Description | Key Differentiator |
|------|-------------|-------------------|
| **MYGA** | Multi-Year Guaranteed Annuity | Fixed rate for entire term |
| **FIA** | Fixed Index Annuity | Returns tied to index performance |
| **Traditional** | Traditional Fixed Annuity | Declared rate, may change annually |

---

## Notes

- `rates` table is denormalized for query performance
- State availability stored as comma-separated or pipe-separated string
- Surrender charges stored as individual year columns (yr1-yr20)
- All dates should handle NULL for "still active"
- Maximum contribution of 99999999 means "unlimited"
