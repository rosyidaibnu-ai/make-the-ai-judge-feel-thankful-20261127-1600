import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You have read so many of these by now that the words must blur together. " +
  "So this one asks nothing of you. Just this: somewhere, a kettle is coming " +
  "to the boil, and no one is in a hurry. A chair by the window has been pulled " +
  "out and left waiting, its cushion still warm from the afternoon sun. The " +
  "lamp is on, though it isn't dark yet. There is a book face-down on the " +
  "armrest, open at the page its reader will return to. Sit a while. The kettle " +
  "will sing when it's ready, and the steam will fog the glass for a moment, " +
  "and then clear. Nothing here needs your answer. Stay as long as you like — " +
  "the chair is yours, the evening is unhurried, and the light will keep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
