export function applyMemory(invoice: any, memory: any) {
  let applied: string[] = [];
  let confidenceBoost = 0;

  // -------------------------------
  // 1. Vendor rule: Leistungsdatum
  // -------------------------------
  memory.vendorRules.forEach((rule: any) => {
    if (
      rule.vendor === invoice.vendor &&
      rule.pattern === "Leistungsdatum" &&
      invoice.fields.serviceDate === null &&
      invoice.rawText.includes("Leistungsdatum")
    ) {
      invoice.fields.serviceDate =
        invoice.rawText.split("Leistungsdatum:")[1]
          .trim()
          .split("\n")[0];

      applied.push("serviceDate filled from Leistungsdatum");
      confidenceBoost += 0.1;
    }
  });

  // --------------------------------
  // 2. VAT included logic (Parts AG)
  // --------------------------------
  if (
    invoice.vendor === "Parts AG" &&
    invoice.rawText.toLowerCase().includes("vat") &&
    invoice.rawText.toLowerCase().includes("incl")
  ) {
    applied.push("VAT included in total; tax recalculation suggested");
    confidenceBoost += 0.1;
  }

  // --------------------------------
  // 3. Freight SKU mapping
  // --------------------------------
  if (
    invoice.vendor === "Freight & Co" &&
    invoice.fields.lineItems &&
    invoice.fields.lineItems[0]?.description &&
    invoice.fields.lineItems[0].description.toLowerCase().includes("seefracht")
  ) {
    invoice.fields.lineItems[0].sku = "FREIGHT";
    applied.push("Mapped Seefracht/Shipping to SKU FREIGHT");
    confidenceBoost += 0.1;
  }

  // --------------------------------
  // 4. Duplicate invoice detection
  // --------------------------------
  const isDuplicate = memory.seenInvoices.some(
    (i: any) =>
      i.vendor === invoice.vendor &&
      i.invoiceNumber === invoice.fields.invoiceNumber
  );

  if (isDuplicate) {
    applied.push("Duplicate invoice detected");
    confidenceBoost -= 0.2;
  } else {
    // record invoice as seen
    memory.seenInvoices.push({
      vendor: invoice.vendor,
      invoiceNumber: invoice.fields.invoiceNumber
    });
  }

  return { invoice, applied, confidenceBoost };
}
