/** Browser subset of ml/src/textnorm. The full bnunicodenormalizer pass is Python-only. */

const BN = "০১২৩৪৫৬৭৮৯";
const LAT = "0123456789";

export type NormMode = "strict" | "lenient";
export type DigitMode = "keep" | "bn" | "lat";

function mapDigits(text: string, digits: DigitMode): string {
  if (digits === "keep") return text;
  const from = digits === "bn" ? LAT : BN;
  const to = digits === "bn" ? BN : LAT;
  let out = "";
  for (const ch of text) {
    const i = from.indexOf(ch);
    out += i >= 0 ? to[i] : ch;
  }
  return out;
}

function fold(token: string): string {
  if (token.includes("\u200d") || token.includes("\u200c")) return token.normalize("NFC");
  return token
    .normalize("NFC")
    .replaceAll("অা", "আ")
    .replaceAll("য়", "য়")
    .replaceAll("ড়", "ড়")
    .replaceAll("ঢ়", "ঢ়");
}

function unifyPunct(text: string): string {
  return text
    .replaceAll("॥", "।")
    .replaceAll("|", "।")
    .replace(/(?<=[\u0980-\u09E5])\.(?![\d০-৯])/g, "।")
    .replace(/[ \t]+([।,?!])/g, "$1")
    .replace(/([।?!])(?=[^\s\n])/g, "$1 ")
    .replace(/।{2,}/g, "।")
    .replace(/\?{2,}/g, "?")
    .replace(/!{2,}/g, "!");
}

export function normalizeText(text: string, mode: NormMode = "strict", digits: DigitMode = "keep"): string {
  let raw = text.normalize("NFC");
  if (mode === "lenient") raw = raw.replaceAll("\u200d", "").replaceAll("\u200c", "");
  const lines = raw.split("\n").map((line) => {
    const tokens = line.trim().split(/\s+/).filter(Boolean).map(fold);
    return unifyPunct(tokens.join(" "));
  });
  let out = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (mode === "lenient") {
    out = out.replace(/[।॥|,?!;:"“”‘’()[\]{}\u2026—–-]/g, " ");
    out = out.toLowerCase();
    out = mapDigits(out, digits === "bn" ? "bn" : "lat");
    return out.replace(/[^\S\n]+/g, " ").trim();
  }
  return mapDigits(out, digits);
}
