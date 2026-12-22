#!/usr/bin/env python3
"""Validate a German e-invoice (XRechnung 3.0.2 / UBL 2.1).

Usage:  python validate_invoice.py invoice.xml

Two gates:
  1. XSD validation against the official KoSIT validator configuration
     (downloaded once, cached in ~/.cache/xrechnung/).
  2. Arithmetic + XRechnung field checks that the XSD cannot see
     (BuyerReference BT-10, seller/buyer EndpointID BT-34/BT-49,
      VAT id shape, line net totals, VAT, gross, due date >= issue date).

Exit code 0 only when both gates pass. Needs lxml.
"""
from __future__ import annotations
import io, os, sys, zipfile
from decimal import Decimal, ROUND_HALF_UP
from urllib.request import urlopen

CFG_URL = ("https://github.com/itplr-kosit/validator-configuration-xrechnung/"
           "releases/download/v2026-08-31/"
           "xrechnung-3.0.2-validator-configuration-2026-08-31.zip")
CACHE = os.path.join(os.path.expanduser("~"), ".cache", "xrechnung")
NS = {"inv": "urn:oasis:names:specification:ubl:schema:xsd:Invoice-2",
      "cac": "urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2",
      "cbc": "urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"}


def xsd_path():
    os.makedirs(CACHE, exist_ok=True)
    target = os.path.join(CACHE, "UBL-Invoice-2.1.xsd")
    if os.path.exists(target):
        return target
    blob = urlopen(CFG_URL, timeout=120).read()
    z = zipfile.ZipFile(io.BytesIO(blob))
    for n in z.namelist():
        if n.startswith("resources/ubl/2.1/xsd/") and n.endswith(".xsd"):
            z.extract(n, CACHE)
    return os.path.join(CACHE, "resources/ubl/2.1/xsd/maindoc/UBL-Invoice-2.1.xsd")


def rules(doc):
    """Field/arithmetic rules on top of the XSD. Returns list of problems."""
    bad = []
    t = lambda xp: [(e.text or "").strip() for e in doc.xpath(xp, namespaces=NS)]
    if not t("//cbc:BuyerReference"):
        bad.append("BR-DE-15: cbc:BuyerReference (BT-10) missing")
    for role, xp in (("seller", "//cac:AccountingSupplierParty//cbc:EndpointID"),
                     ("buyer", "//cac:AccountingCustomerParty//cbc:EndpointID")):
        if not t(xp):
            bad.append("BR-DE-16/17: %s cbc:EndpointID (BT-34/49) missing" % role)
    for vat in t("//cac:PartyTaxScheme/cbc:CompanyID"):
        if not (vat.startswith("DE") and len(vat) == 11 and vat[2:].isdigit()):
            bad.append("VAT id shape unexpected: %r (DE + 9 digits)" % vat)
    iss = t("//cbc:IssueDate")[:1]
    due = t("//cbc:DueDate")[:1]
    if iss and due and due[0] < iss[0]:
        bad.append("due_date %s is before issue_date %s" % (due[0], iss[0]))
    cents = lambda s: Decimal(s).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    lines = doc.xpath("//cac:InvoiceLine", namespaces=NS)
    net = sum((cents(l.xpath("./cbc:LineExtensionAmount/text()", namespaces=NS)[0]) for l in lines), Decimal("0.00"))
    tot = lambda tag: cents(t("//cac:LegalMonetaryTotal/cbc:%s" % tag)[0]) if t("//cac:LegalMonetaryTotal/cbc:%s" % tag) else None
    if tot("LineExtensionAmount") != net:
        bad.append("LineExtensionAmount %s != sum of lines %s" % (tot("LineExtensionAmount"), net))
    if tot("TaxExclusiveAmount") != net:
        bad.append("TaxExclusiveAmount %s != net %s" % (tot("TaxExclusiveAmount"), net))
    vat = cents(t("//cac:TaxTotal/cbc:TaxAmount")[0])
    if tot("PayableAmount") != net + vat:
        bad.append("PayableAmount %s != net %s + vat %s" % (tot("PayableAmount"), net, vat))
    gross = tot("TaxInclusiveAmount")
    if gross is not None and gross != net + vat:
        bad.append("TaxInclusiveAmount %s != net %s + vat %s" % (gross, net, vat))
    return bad


def main():
    if len(sys.argv) < 2:
        print(__doc__); return 2
    from lxml import etree
    doc = etree.parse(sys.argv[1])
    schema = etree.XMLSchema(etree.parse(xsd_path()))
    ok_xsd = schema.validate(doc)
    problems = [] if ok_xsd else ["XSD: " + str(e.message) for e in schema.error_log[:10]]
    problems += rules(doc)
    for p in problems:
        print("FAIL", p[:200])
    print("XSD-valid:", ok_xsd, "| rule problems:", len(problems))
    print("VERDICT:", "VALID" if not problems else "INVALID")
    return 0 if not problems else 1


if __name__ == "__main__":
    raise SystemExit(main())
