# Memory-Driven Invoice Processing Agent

## Overview
This project implements a memory-driven learning layer for invoice processing.
The system learns from past human corrections and applies this knowledge to
future invoices to improve automation while remaining explainable and safe.

No machine learning models are used. Learning is achieved through
persistent, rule-based memory.

---

## Key Features
- Vendor-specific memory (e.g. "Leistungsdatum" → serviceDate)
- Learning from repeated human corrections
- Confidence-based decision making
- Duplicate invoice detection
- Explainable audit trail for every decision
- Persistent memory across runs (file-based storage)

---

## Architecture
The system follows a simple agent pipeline:

1. Recall memory
2. Apply memory
3. Decide (auto-accept or human review)
4. Learn from human corrections

---

## Tech Stack
- Node.js
- TypeScript (strict mode)
- File-based persistence (JSON)

---

## How to Run
```bash
npm install
npx ts-node src/demo.ts
