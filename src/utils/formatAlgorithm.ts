/** Display form of a token list: ["(", "R", "U", ")", "* 2"] becomes "(R U) ×2". */
export const formatAlgorithm = (tokens: string[]) =>
  tokens
    .join(" ")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")")
    .replace(/\* ?(\d+)/g, "×$1");
