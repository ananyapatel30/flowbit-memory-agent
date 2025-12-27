import invoicesData from "../data/invoices.json";
import correctionsData from "../data/human_corrections.json";
import { loadMemory } from "./memoryStore";
import { learnFromHuman } from "./learn";
import { applyMemory } from "./applyMemory";
import { decide } from "./decide";

// Cast JSON imports (required for TypeScript strict mode)
const invoices = invoicesData as any[];
const corrections = correctionsData as any[];

/**
 * Core pipeline:
 * recall → apply → decide → (learn happens outside)
 */
function processInvoice(invoice: any) {
  const memory = loadMemory();

  // APPLY MEMORY
  const applied = applyMemory(invoice, memory);

  // DECIDE
  const finalConfidence =
    invoice.confidence + applied.confidenceBoost;

  const decision = decide(finalConfidence);

  // RETURN REQUIRED OUTPUT CONTRACT
  return {
    normalizedInvoice: applied.invoice.fields,

    proposedCorrections: applied.applied,

    requiresHumanReview: decision.requiresHumanReview,

    reasoning:
      applied.applied.length > 0
        ? "Applied vendor-specific memory learned from past human corrections"
        : "No reliable memory found; invoice sent for human review",

    confidenceScore: finalConfidence,

    auditTrail: [
      {
        step: "recall",
        timestamp: new Date().toISOString(),
        details: "Loaded vendor and correction memory from persistent store"
      },
      {
        step: "apply",
        timestamp: new Date().toISOString(),
        details:
          applied.applied.length > 0
            ? applied.applied
            : "No memory rules applied"
      },
      {
        step: "decide",
        timestamp: new Date().toISOString(),
        details: decision.requiresHumanReview
          ? "Confidence below threshold, human review required"
          : "Confidence sufficient, auto-accepted"
      }
    ]
  };
}

// -------------------------
// DEMO FLOW (IMPORTANT)
// -------------------------

// RUN 1 — Before learning
console.log("RUN 1:");
console.log(processInvoice(invoices[0]));

// LEARN — Apply human correction
const fix = corrections.find(
  (c: any) => c.invoiceId === invoices[0].invoiceId
);

if (fix) {
  fix.corrections.forEach((c: any) => {
    learnFromHuman(invoices[0], c);
  });
}

// RUN 2 — After learning
console.log("RUN 2:");
console.log(JSON.stringify(processInvoice(invoices[0]), null, 2));

