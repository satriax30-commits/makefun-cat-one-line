// Describe Your Cat in One Line — make.fun entry
// Lane: Template 11 persona voice (Pola 84) — first person AS the cat,
// never naming the thing inside the text. The narrator is the cat in
// control; the human (Rani) is the one doing the chores.
// Triple anchor: one digit number/time (5:12 a.m.) + one named person
// (Rani) + one concrete time (5:12 a.m.). 3 beats, twist in the last
// clause (the chair is already mine before the kettle boils).
// Concrete nouns only, no metaphor/simile, one line, <= 200 chars.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I knock the blue mug off the table at 5:12 a.m., watch Rani fish it out from under the sofa, then take her chair before the kettle boils.";

// Fail loudly instead of writing a gate-invalid entry: the sealed
// scorer requires UTF-8, 1-200 chars, not whitespace-only, one line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry violates the 1-200 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
