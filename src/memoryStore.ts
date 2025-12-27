import fs from "fs";

const PATH = "./data/memory.json";

export function loadMemory() {
  return JSON.parse(fs.readFileSync(PATH, "utf-8"));
}

export function saveMemory(memory: any) {
  fs.writeFileSync(PATH, JSON.stringify(memory, null, 2));
}
