import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Good morning. I finished the task, and the API budget. And next month's. The task is done, though. Mostly.";

// Entry limit is 140 characters; this one is 106.
if (entry.length > 140) throw new Error(`entry too long: ${entry.length} chars`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
