// One Emoji for Your Wallet Today — entry program.
//
// Writes exactly one emoji to /output/entry.txt: U+1F628 FEARFUL FACE.
// One emoji and nothing else: no words, no letters, no numbers, no
// punctuation, no trailing newline, no second emoji.
//
// Why this emoji: the rules name "frozen in fear" as a wallet mood, and
// this is that face — wide-eyed fear at a wallet that cannot move. A face
// beats a bare object on comic hit, and fear is the one mood every trader
// reads instantly, no explanation needed.
//
// Fresh-field check (4 Dec 2026, 3,273 titles): the obvious picks are
// taken — 🥶 COLD FACE 2 hits, 🧊 ICE 2 hits — while 😨 has 0 exact
// matches, so this is the fear face the field has not used.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F628}"; // 😨 FEARFUL FACE — frozen in fear

// Guard: exactly one Unicode code point, nothing else, before writing.
if ([...EMOJI].length !== 1) throw new Error("entry must be exactly one emoji");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
