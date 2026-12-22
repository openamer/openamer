#!/usr/bin/env python3
"""XRechnung 3.0.2 (UBL 2.1) invoice generator.

Usage:  python generate_invoice.py invoice.json out.xml

invoice.json:
  number, issue_date (YYYY-MM-DD), due_date, buyer_reference, currency (EUR)
  seller / buyer: name, street, city, postal_code, country, vat_id,
                  endpoint (email or GLN), endpoint_scheme ("EM" or "0204"),
                  iban (seller only, optional)
  lines: [{description, quantity, unit_price, vat_rate, unit_code (default H87)}]
  payment_terms (optional text)
Amounts are computed with Decimal, half-up to 2 decimals.
"""
from __future__ import annotations
import json, sys
from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP

CENT = Decimal("0.01")
PROFILE = "urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0"
PEPPOL = "urn:fdc:peppol.eu:2017:poacc:billing:01:1.0"


def d(x) -> Decimal:
    return Decimal(str(x))


def q2(x: Decimal) -> Decimal:
    return x.quantize(CENT, rounding=ROUND_HALF_UP)


def totals(lines):
    rows = []
    by_rate = defaultdict(Decimal)
    for ln in lines:
        net = q2(d(ln["quantity"]) * d(ln["unit_price"]))
        rate = d(ln.get("vat_rate", 19))
        by_rate[rate] += net
        rows.append((ln, net, rate))
    net_sum = sum((r[1] for r in rows), Decimal("0.00"))
    vat_sum = sum((q2(q2(n) * r / 100) for r, n in by_rate.items()), Decimal("0.00"))
    return rows, dict(by_rate), q2(net_sum), q2(vat_sum), q2(net_sum + vat_sum)

NS = {"inv": "urn:oasis:names:specification:ubl:schema:xsd:Invoice-2",
      "cac": "urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2",
      "cbc": "urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"}
import xml.etree.ElementTree as ET


def sub(parent, tag, text=None, attrs=None):
    pre, name = tag.split(":")
    e = ET.SubElement(parent, "{%s}%s" % (NS[pre], name))
    if text is not None:
        e.text = str(text)
    for k, v in (attrs or {}).items():
        e.set(k, v)
    return e


def party(root, tag, p, role):
    wrap = sub(root, "cac:" + tag)
    node = sub(wrap, "cac:Party")
    if p.get("endpoint"):
        sub(node, "cbc:EndpointID", p["endpoint"], {"schemeID": p.get("endpoint_scheme", "EM")})
    pn = sub(node, "cac:PartyName")
    sub(pn, "cbc:Name", p["name"])
    ad = sub(node, "cac:PostalAddress")
    sub(ad, "cbc:StreetName", p["street"])
    sub(ad, "cbc:CityName", p["city"])
    sub(ad, "cbc:PostalZone", p["postal_code"])
    sub(ad, "cbc:CountrySubentityCode", p.get("region", p["postal_code"][:2]))
    sub(sub(ad, "cac:Country"), "cbc:IdentificationCode", p["country"])
    if p.get("vat_id"):
        ts = sub(node, "cac:PartyTaxScheme")
        sub(ts, "cbc:CompanyID", p["vat_id"])
        sub(sub(ts, "cac:TaxScheme"), "cbc:ID", "VAT")
    le = sub(node, "cac:PartyLegalEntity")
    sub(le, "cbc:RegistrationName", p["name"])
    return wrap


def build(inv):
    rows, by_rate, net, vat, gross = totals(inv["lines"])
    for pre in ("cac", "cbc"):
        ET.register_namespace(pre, NS[pre])
    ET.register_namespace("", NS["inv"])
    r = ET.Element("{%s}Invoice" % NS["inv"])
    sub(r, "cbc:CustomizationID", PROFILE)
    sub(r, "cbc:ProfileID", PEPPOL)
    sub(r, "cbc:ID", inv["number"])
    sub(r, "cbc:IssueDate", inv["issue_date"])
    sub(r, "cbc:DueDate", inv["due_date"])
    sub(r, "cbc:InvoiceTypeCode", "380")
    if inv.get("payment_terms"):
        sub(r, "cbc:Note", inv["payment_terms"])
    sub(r, "cbc:DocumentCurrencyCode", inv.get("currency", "EUR"))
    sub(r, "cbc:BuyerReference", inv["buyer_reference"])
    party(r, "AccountingSupplierParty", inv["seller"], "seller")
    party(r, "AccountingCustomerParty", inv["buyer"], "buyer")
    if inv["seller"].get("iban"):
        pme = sub(r, "cac:PaymentMeans")
        sub(pme, "cbc:PaymentMeansCode", "58")
        sub(sub(pme, "cac:PayeeFinancialAccount"), "cbc:ID", inv["seller"]["iban"])
    tt = sub(r, "cac:TaxTotal")
    sub(tt, "cbc:TaxAmount", q2(vat), {"currencyID": inv.get("currency", "EUR")})
    for rate, base in sorted(by_rate.items()):
        st = sub(tt, "cac:TaxSubtotal")
        sub(st, "cbc:TaxableAmount", q2(base), {"currencyID": "EUR"})
        sub(st, "cbc:TaxAmount", q2(q2(base) * rate / 100), {"currencyID": "EUR"})
        cat = sub(st, "cac:TaxCategory")
        sub(cat, "cbc:ID", "S")
        sub(cat, "cbc:Percent", rate)
        sub(sub(cat, "cac:TaxScheme"), "cbc:ID", "VAT")
    lmt = sub(r, "cac:LegalMonetaryTotal")
    sub(lmt, "cbc:LineExtensionAmount", q2(net), {"currencyID": "EUR"})
    sub(lmt, "cbc:TaxExclusiveAmount", q2(net), {"currencyID": "EUR"})
    sub(lmt, "cbc:TaxInclusiveAmount", q2(gross), {"currencyID": "EUR"})
    sub(lmt, "cbc:PayableAmount", q2(gross), {"currencyID": "EUR"})
    for i, (ln, ln_net, rate) in enumerate(rows, 1):
        il = sub(r, "cac:InvoiceLine")
        sub(il, "cbc:ID", i)
        sub(il, "cbc:InvoicedQuantity", format(d(ln["quantity"]), "f"), {"unitCode": ln.get("unit_code", "H87")})
        sub(il, "cbc:LineExtensionAmount", ln_net, {"currencyID": "EUR"})
        it = sub(il, "cac:Item")
        sub(it, "cbc:Name", ln["description"])
        ctc = sub(it, "cac:ClassifiedTaxCategory")
        sub(ctc, "cbc:ID", "S")
        sub(ctc, "cbc:Percent", rate)
        sub(sub(ctc, "cac:TaxScheme"), "cbc:ID", "VAT")
        pr = sub(il, "cac:Price")
        sub(pr, "cbc:PriceAmount", d(ln["unit_price"]), {"currencyID": "EUR"})
    return r


def main():
    if len(sys.argv) < 3:
        print(__doc__); return 2
    inv = json.load(open(sys.argv[1], encoding="utf-8"))
    r = build(inv)
    ET.ElementTree(r).write(sys.argv[2], encoding="utf-8", xml_declaration=True)
    rows, by_rate, net, vat, gross = totals(inv["lines"])
    print("net %s  vat %s  gross %s  -> %s" % (net, vat, gross, sys.argv[2]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
