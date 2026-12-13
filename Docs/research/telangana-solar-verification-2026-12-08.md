# Telangana Solar Plan — Tariff, Subsidy & Verification Report

**Checked on:** 8 December 2026  
**Applicable tariff period checked:** FY 2026–27 (1 April 2026–31 March 2027)  
**Scope:** LT-I domestic/residential consumers in Telangana, with specific notes for rooftop solar under net metering.

**Status (13 December 2026):** Teja reviewed the net-metering and tariff information and confirmed it against the relevant government and order documents. The sources listed in this note are approved, and no content change is needed. The order PDFs themselves are not stored in the repo; the links in this note are the record. The 7 July 2025 amendment is still not verified in the repo copy of the MNRE guideline (see the note in section 3).

## Executive decisions

| Item | Finding | Action for the PLAN |
|---|---|---|
| Tariff source | **Verified** against the FY 2026–27 tariff schedule published by TGSPDCL and the corresponding TGERC order record (O.P. 79/2025 and O.P. 80/2025). | Replace the third-party summary with the official TGSPDCL PDF and link the TGERC order index. Keep the rates date-scoped to FY 2026–27. |
| PM Surya Ghar subsidy | **Verified** against MNRE's operational guidelines and the National Portal. | Replace the Delhi page with the national PM Surya Ghar portal and MNRE guidelines. Use the general-category CFA amounts for Telangana. |
| 101/201-unit bill jumps | **Confirmed for ordinary domestic tariff-category selection.** The supplied amounts are correct energy-charge calculations. | Explain the category change; do not label these figures as the complete payable bill. |
| Rooftop-solar net metering | **Important exception:** TGERC's FY 2026–27 order directs tariff slabs for net-metered rooftop solar consumers to be based on **net consumption (import minus export)**, not gross import. | The solar calculator must use net billed units for category/slab selection where the consumer is on net metering. |
| `tariffVerified` / `subsidyVerified` | The research findings are verified as of the date above. The PLAN's runtime values and source fields have **not** been inspected or changed in this task. | Do not treat existing `true` values as proof that the source links were corrected. Re-affirm them only after the PLAN references and tests are updated. |
| F2 | **Still an implementation/policy decision.** The factual research does not settle how long a verification flag should remain valid. | Recommended resolution: make verification date-scoped and evidence-backed; see “Flags and F2” below. |

---

## 1. Official Telangana domestic tariff

The official TGSPDCL retail supply tariff schedule for FY 2026–27 states that it applies from **1 April 2026 through 31 March 2027** for TGSPDCL, TGNPDCL and CESS Sircilla. The TGERC current-year orders page lists the Commission's FY 2026–27 revised ARR and retail-supply tariff order in **O.P. No. 79 of 2025 (TGNPDCL) and O.P. No. 80 of 2025 (TGSPDCL)**.

### LT-I domestic energy rates

| Tariff category | Monthly consumption category | Energy rate |
|---|---:|---:|
| LT-I(A) — up to 100 units | 0–50 units | ₹1.95/unit |
| LT-I(A) — up to 100 units | 51–100 units | ₹3.10/unit |
| LT-I(B)(i) — above 100, up to 200 | 0–100 units | ₹3.40/unit |
| LT-I(B)(i) — above 100, up to 200 | 101–200 units | ₹4.80/unit |
| LT-I(B)(ii) — above 200 | 0–200 units | ₹5.10/unit |
| LT-I(B)(ii) — above 200 | 201–300 units | ₹7.70/unit |
| LT-I(B)(ii) — above 200 | 301–400 units | ₹9.00/unit |
| LT-I(B)(ii) — above 200 | 401–800 units | ₹9.50/unit |
| LT-I(B)(ii) — above 200 | Above 800 units | ₹10.00/unit |

The schedule also lists fixed/demand charges for LT-I domestic service. Those charges, electricity duty/taxes/cess and other applicable bill adjustments are **not included** in the energy-charge examples below. Confirm the sanctioned load and actual bill format before estimating the final amount.

### Do the jumps at 101 and 201 units match the schedule?

**Yes.** The schedule selects the applicable consumption category, and the energy rates within that selected category produce the amounts in the PLAN. This is not a marginal calculation that carries the lower category's rates forward after crossing the category threshold.

| Monthly units | Calculation under the selected category | Energy charges |
|---:|---|---:|
| 100 | (50 × ₹1.95) + (50 × ₹3.10) | **₹252.50** |
| 101 | (100 × ₹3.40) + (1 × ₹4.80) | **₹344.80** |
| 200 | (100 × ₹3.40) + (100 × ₹4.80) | **₹820.00** |
| 201 | (200 × ₹5.10) + (1 × ₹7.70) | **₹1,027.70** |

Therefore, the jumps from **₹252.50 to ₹344.80** and from **₹820.00 to ₹1,027.70** are consistent with the FY 2026–27 LT-I category structure. These numbers are **energy charges only**, not the complete bill payable.

### Rooftop-solar net-metering exception — do not use gross import

The FY 2026–27 TGERC retail-supply tariff order's solar-billing discussion (Section 3.30, particularly the Commission's direction in paragraph 3.30.4) directs the DISCOMs to determine tariff slabs for **net-metered rooftop-solar consumers using net consumption — imported energy minus exported energy**. In other words, do not select the 100/200-unit category using gross grid imports alone when the consumer is covered by net metering.

TGERC's **Telangana Electricity Regulatory Commission (Rooftop Solar PV Grid-Interactive Systems) Regulation No. 1 of 2025**, particularly the individual net-metering provisions in Clause 8.1.3, also describes adjustment of exported energy against imported energy to calculate net billed energy. It provides for applicable minimum charges and, where exports exceed imports, settlement of surplus energy at the applicable solar purchase rate. Other permitted charges, duties and taxes may still apply.

**Implementation rule:**

- Ordinary non-solar domestic bill: apply the applicable LT-I consumption category to the billed monthly consumption.
- Net-metered rooftop-solar bill: first calculate net consumption under the applicable metering arrangement (normally import minus export for the individual net-metering case), then determine the tariff category/slab from that net quantity. Add applicable fixed/minimum charges, duties, taxes and other lawful bill components separately.
- Do not apply this net-metering rule to gross-metering or another settlement arrangement without checking that arrangement's governing terms.

---

## 2. PM Surya Ghar subsidy — Telangana

The applicable central scheme source is the **PM Surya Ghar: Muft Bijli Yojana National Portal**, supported by the Ministry of New and Renewable Energy (MNRE) operational guidelines. Telangana is not listed among the special-category States/UTs in the central guideline's higher-rate list; use the **general-category residential CFA** below.

### Central Financial Assistance (CFA) for an eligible residential household

| Installed eligible capacity | Central CFA |
|---:|---:|
| 1 kW | ₹30,000 |
| 2 kW | ₹60,000 |
| 3 kW | ₹78,000 |
| Above 3 kW | **₹78,000 maximum** (no additional individual-household CFA beyond 3 kW) |

The calculation is ₹30,000/kW for the first 2 kW plus ₹18,000/kW for the next 1 kW. The maximum individual residential-household CFA is therefore **₹78,000**.

For eligible Group Housing Societies (GHS)/Resident Welfare Associations (RWA) common facilities, the guidelines specify ₹18,000/kW, subject to the scheme's 500 kW limit (at 3 kW per dwelling) and the applicable overall cap, which is inclusive of individual household rooftop plants. This is a separate common-facility provision, not an extra individual-household subsidy.

### Vendor and installation rules

1. The consumer applies through the **PM Surya Ghar National Portal** using a valid electricity consumer account number for the relevant DISCOM.
2. The consumer must select a vendor registered on the **National Portal** for the scheme. The vendor's current portal registration should be checked at the time of selection; a name on a Telangana list alone should not replace this check.
3. The consumer and vendor mutually agree the system price. The central scheme does not prescribe a single compulsory retail price for every vendor/system.
4. The installation must comply with the scheme's technical requirements, including **DCR (domestic-content requirement) modules** made using domestically manufactured solar cells. Non-compliant modules can make the installation ineligible for CFA.
5. The registered vendor is responsible for the scheme-required **five-year free comprehensive maintenance** commitment (CMC), as specified in the MNRE guidelines.
6. The installation and required details/documents are submitted through the portal. The DISCOM carries out the prescribed inspection/verification and commissioning workflow. CFA is processed only after the required portal and DISCOM approvals; it is not an upfront guaranteed discount from the installer.

**Telangana cross-check:** TGREDCO's official Solar Links page provides Telangana-specific solar/CFA information, empanelled-supplier information and links for TGSPDCL/TGNPDCL processes. Use it as a state-level navigation source, but verify the chosen vendor's scheme registration on the National Portal as well.

**Important eligibility note:** These are the published central scheme rates, not a guarantee that every applicant or every installation will receive subsidy. Household eligibility, consumer-account details, capacity limits, technical compliance, vendor registration and DISCOM approval still apply. No additional Telangana state top-up is included in the figures above; add one only if a current official State/MNRE notification and the National Portal confirm it.

---

## 3. Correct source links to use in the PLAN

### Tariff and solar billing

- [TGSPDCL — Retail Supply Tariff Schedule FY 2026–27 (official PDF)](https://tgsouthernpower.org/resources/PDF/Tariffs/69tarifffile.pdf) — direct schedule containing the LT-I domestic rates; effective 1 April 2026 to 31 March 2027.
- [TGERC — Current Year Tariff Orders](https://www.tgerc.telangana.gov.in/currentyearorders.php) — official Commission order register; locate the FY 2026–27 O.P. 79/2025 and O.P. 80/2025 retail-supply tariff order entry and use its **View** link for the full order.
- [TGERC — Tariff Schedule index](https://www.tgerc.telangana.gov.in/tariffschdule.php) — official regulator index listing the FY 2026–27 retail supply tariff schedule.
- [TGERC — Rooftop Solar PV Grid-Interactive Systems Regulation No. 1 of 2025 (official PDF)](https://www.tgerc.telangana.gov.in/file_upload/uploads/Regulations/Final/tserc/2025/Final%20Solar%20Roof%20top%20Regulation%201%20of%202025%2015112025.pdf) — net-metering and billing provisions, including Clause 8.1.3.

### Subsidy and vendor eligibility

- [PM Surya Ghar — National Portal](https://pmsuryaghar.gov.in) — national application and registered-vendor portal.
- [MNRE — PM Surya Ghar Operational Guidelines (official PDF; the copy in `Docs/official-sources/` does not state a 7 July 2025 amendment, so that amendment is not verified in the repo)](https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf) — CFA rates, domestic-content/technical requirements, vendor registration and maintenance obligations.
- [TGREDCO — Solar Links](https://www.tgredco.telangana.gov.in/SolarLinks.aspx) — Telangana-specific links, CFA information and empanelled-supplier information.
- [TGREDCO — CFA Subsidy Structure (official PDF)](https://tgredco.telangana.gov.in/Updates_2024/CFA_Subsidy_Structure.pdf) — Telangana agency's published summary of the central CFA structure; use the MNRE guideline as the governing detailed scheme document.

---

## 4. Verification flags and F2 decision

### What is verified now

- **Tariff facts:** verified against the FY 2026–27 TGSPDCL schedule and the TGERC FY 2026–27 order record, as of 8 December 2026.
- **Subsidy facts:** verified against the MNRE operational guidelines (the repo copy has no 7 July 2025 amendment text; not verified in the repo), the National Portal and TGREDCO's official links, as of 8 December 2026.
- **PLAN/code state:** not verified. The PLAN file/repository was not supplied in this task, so the existing source fields, flag assignments and F2 implementation have not been inspected or modified.

### Recommended flag contract

Do not let a permanent boolean by itself imply that the underlying rule is current. Store the evidence and date alongside each flag. For example:

```json
{
  "tariffVerified": true,
  "tariffVerifiedAt": "2026-12-08",
  "tariffValidFrom": "2026-04-01",
  "tariffValidThrough": "2027-03-31",
  "tariffSource": "https://tgsouthernpower.org/resources/PDF/Tariffs/69tarifffile.pdf",
  "subsidyVerified": true,
  "subsidyVerifiedAt": "2026-12-08",
  "subsidySource": "https://pmsuryaghar.gov.in"
}
```

This is an illustrative metadata contract, not a claim that these fields already exist in the PLAN. The tariff flag should expire or be rechecked when the applicable tariff year ends or a new order/schedule takes effect. The subsidy flag should be rechecked when MNRE changes the guidelines, the National Portal terms/vendor rules change, or the State announces a top-up.

### Suggested F2 resolution

**Keep F2 open until the owner decides the flag semantics, but adopt this recommended policy:**

1. `tariffVerified` and `subsidyVerified` mean “the currently applicable official source and rule have been checked on `verifiedAt`,” not “this value is permanently true.”
2. Set the flags to `true` only after the PLAN's source URLs are replaced with the official sources above and tests confirm the correct tariff period, subsidy amounts and net-metering calculation.
3. Until that source correction and code-level check are completed, treat the existing `true` values as **untrusted/stale**, even though the underlying figures in this report are verified.
4. Add a visible `verifiedAt` date and a refresh/expiry rule. Tariff verification for this schedule is valid only for FY 2026–27 unless the regulator/DISCOM issues a superseding order.

---

## Verification limitations

This report verifies the published rules and calculations; it does not inspect or modify the PLAN's source code, runtime flags, tariff calculator, or F2 ticket because those files were not attached. The official TGERC order register and the direct TGSPDCL tariff-schedule PDF are linked above. For the full order, open the FY 2026–27 O.P. 79/2025 and O.P. 80/2025 entry on the TGERC order register and use its official **View** link.
