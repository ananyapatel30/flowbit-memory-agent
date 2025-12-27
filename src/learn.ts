import { loadMemory, saveMemory } from "./memoryStore";

export function learnFromHuman(invoice: any, correction: any) {
  const memory = loadMemory();

  if (
    correction.field === "serviceDate" &&
    correction.reason.includes("Leistungsdatum")
  ) {
    memory.vendorRules.push({
      vendor: invoice.vendor,
      pattern: "Leistungsdatum",
      field: "serviceDate",
      confidence: 0.6
    });
  }

  saveMemory(memory);
}
