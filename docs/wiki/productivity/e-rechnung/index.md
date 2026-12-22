---
title: e-rechnung
description: Use when a German e-invoice (XRechnung) must be issued.
---

# e-rechnung

**Description:** Use when a German e-invoice (XRechnung) must be issued.
**Lines:** 121 | **Code:** 4 | **Dir:** `e-rechnung`

---

---
name: e-rechnung
description: "Use when a German e-invoice (XRechnung) must be issued."
version: 1.0.0
author: OpenAmer Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  openamer:
    tags: [invoice, xrechnung, en16931, ubl, germany, bookkeeping]
    related_skills: [docx, pdf, xlsx]
prerequisites:
  commands: [python]
---

# e-rechnung (XRechnung 3.0.2)

## overview

Generates and validates German e-invoices as **XRechnung 3.0.2 (UBL 2.1)** - the
pure-XML format German public bodies require and every EN 16931 accounting
system imports. JSON in, schema-valid XML out, plus a second gate that proves
the arithmetic instead of trusting it.

Why now: since 1 Jan 2025 every domestic B2B recipient must accept e-invoices;
from 1 Jan 2027 issuing is mandatory above 800,000 EUR previous-year revenue;
from 1 Jan 2028 for all domestic B2B. Accepted formats: XRechnung and ZUGFeRD
>= 2.0.1 (PDF with embedded XML, except MINIMUM/BASIC-WL).

## when to use

- "Rechnung schreiben", "E-Rechnung", "XRechnung", "Rechnung an Kunde/Behoerde".
- Not for: hybrid ZUGFeRD PDFs, dunning letters, VAT returns, or the printed
  layout of the invoice.

## setup

Python 3.10+ and `lxml`. Network is needed once: the validator downloads the
official KoSIT configuration (schema + XSD) into `~/.cache/xrechnung/`.

## installation

```bash
python -m pip install lxml
python SKILL_DIR/scripts/generate_invoice.py --help   # 0 exit, prints usage
```

## usage

```bash
python SKILL_DIR/scripts/generate_invoice.py invoice.json RE-2026-0001.xml
python SKILL_DIR/scripts/validate_invoice.py RE-2026-0001.xml
```

`invoice.json` (see `scripts/sample_invoice.json`): `number`, `issue_date`,
`due_date`, `buyer_reference`, `currency`, `payment_terms`, `seller` and `buyer`
(`name`, `street`, `postal_code`, `city`, `country`, `vat_id`, `endpoint`,
`endpoint_scheme`, optional `iban`) and `lines` (`description`, `quantity`,
`unit_price`, `vat_rate`).

| EN 16931 | UBL element | Mandatory in XRechnung |
|---|---|---|
| BT-1 number | `cbc:ID` | yes |
| BT-2 issue date | `cbc:IssueDate` | yes |
| BT-3 type code | `cbc:InvoiceTypeCode` = 380 | yes |
| BT-5 currency | `cbc:DocumentCurrencyCode` | yes |
| BT-9 due date | `cbc:DueDate` | one of BT-9/BT-20 |
| BT-10 buyer reference | `cbc:BuyerReference` | yes (BR-DE-15) |
| BT-20 payment terms | `cbc:Note` | optional (text) |
| BT-24 profile | `cbc:CustomizationID` (XRechnung 3.0) | yes |
| BT-31 / BT-48 VAT id | `cac:PartyTaxScheme/cbc:CompanyID` | one of BT-31/BT-32 |
| BT-34 seller endpoint | `cac:AccountingSupplierParty/cac:Party/cbc:EndpointID` | yes |
| BT-49 buyer endpoint | `cac:AccountingCustomerParty/cac:Party/cbc:EndpointID` | yes |

## verification

Two gates, both must pass before the file is handed over:

1. **XSD** - `validate_invoice.py` validates the XML against the official KoSIT
   `UBL-Invoice-2.1.xsd`. Output: `XSD-valid: True`.
2. **Rules + arithmetic** - BuyerReference, seller/buyer EndpointID, VAT-id
   shape, due >= issue, `sum(line net) == LineExtensionAmount ==
   TaxExclusiveAmount`, `net + VAT == TaxInclusiveAmount == PayableAmount`.

Proof the gate bites: change `PayableAmount` by one cent and re-validate - it
prints `FAIL PayableAmount ... != net ... + vat ...` and exits 1.

## pitfalls

- **UBL element order is schema-enforced.** `cbc:BuyerReference` comes late in
  the header, `cbc:Note` (payment terms) right after `cbc:InvoiceTypeCode`,
  `cac:PaymentMeans` before `cac:PaymentTerms`. Error text is "element not
  expected, expected one of ...".
- **`cbc:EndpointID` lives inside `cac:Party`**, not directly under
  `cac:AccountingSupplierParty` / `cac:AccountingCustomerParty`.
- **`Decimal.normalize()` yields `1E+1`**, which is not a valid `xs:decimal`.
  Format quantities with `format(d, "f")`.
- **BT-10 is required even without a customer reference** - write something like
  `ohne Referenz` rather than leaving it out.
- **Schematron is not run.** lxml executes XSLT 1.0 only, the EN 16931
  Schematron ship as XSLT 2.0. The two gates cover the mandatory fields and all
  money arithmetic, not every BR-DE rule.
- **No PDF, no signature, no tax advice.** Layout needs a separate docx/pdf step;
  the tax treatment of the positions stays the user's (or their accountant's)
  call.

## troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `Element ... not expected` | wrong UBL sequence | reorder to the schema sequence |
| `'1E+1' is not a valid value of xs:decimal` | `Decimal.normalize()` | `format(d, "f")` |
| `EndpointID: not expected` | put under the party wrapper | move into `cac:Party` |
| validator cannot download config | no network on first run | run once with network, or pre-place the XSD in `~/.cache/xrechnung/` |
| `XSD-valid: True` but system still rejects | missing Schematron rule | run the KoSIT validator jar, or add the missing BT |

## Exit criteria

`generate_invoice.py` printed net/VAT/gross and wrote the XML;
`validate_invoice.py` printed `XSD-valid: True` and `VERDICT: VALID` with exit
code 0; the invoice number, dates and totals were read back to the user.
