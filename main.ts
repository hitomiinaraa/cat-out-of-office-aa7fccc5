// The comedy engine here is borrowed paperwork.
// A creature with no job suddenly speaks in office procedure.
// That mismatch does the heavy lifting before any punchline arrives.
// I kept the setup plain so the voice feels smug rather than zany.
// Three seized possessions build a tiny staircase of escalation.
// The first two are furniture, which keeps the theft believable.
// The third jumps into rank, and that jump is the real joke.
// Then the closing clause turns a homecoming into a job hunt.
// Nothing begs for a laugh with wordplay or cute spelling.
// Short sentences give the speaker total, unbothered confidence.
// The whole thing should read like a memo nobody dares to appeal.
// Patience lets a quiet sentence arrive exactly when it means to.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Auto-reply: My human is on vacation. I have taken his chair, his bed, and his title. He may reapply for all three upon return.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
