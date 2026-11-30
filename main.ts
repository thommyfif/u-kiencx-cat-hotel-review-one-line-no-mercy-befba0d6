// Cat Hotel Review: One Line, No Mercy: one line, at most 159 characters,
// the funniest review a cat would leave for its human, written as if
// rating a hotel.
//
// The default here is the knocked-glass joke, the 3 a.m. feeding joke, or
// the cardboard-box joke — every cat joke reaches for those first. This
// moves away from all three: the complaints are about the bed (occupied by
// the human), room service (the cans, opened at the wrong hours) and
// checkout (never), and the punch is a coup — the cat has taken over
// management. The human reads as the hotel staff throughout, and the
// complaint is unmistakably feline rather than a person's joke with a cat
// pasted on top.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "One star. The bed has a human in it, room service opens cans at the wrong hours, and checkout is never. I have taken over management.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
