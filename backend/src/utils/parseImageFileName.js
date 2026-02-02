export function parseImageFileName(imageName = "") {
  /*
    Parses a structured image filename into metadata fields
    example: "Hat-Beanie-ExtraWarm-BlackRed-motif-12+1749990456574.png"
*/

  const cleaned = imageName
    .replace(/\.(png|jpe?g)$/i, "")
    .replace(/[+-]\d{10,}$/, "");

  const parts = cleaned.split("-");

  const ITEMS = new Set([
    "hat",
    "sweater",
    "scarf",
    "mittens",
    "gloves",
    "socks",
  ]);
  const MODELS = new Set([
    "simplehat",
    "classichat",
    "tamberet",
    "beanieslouchy",
    "pompomhat",
    "santahat",
    "newsboyhat",
    "citypomh",
    "balaclava",
  ]);
  const WARMTHS = new Set(["lightautumn", "standardwinter", "extremecold"]);
  const METHODS = new Set(["knitted", "amigurumi"]);
  const COLORS = new Set([
    "black",
    "white",
    "red",
    "blue",
    "green",
    "yellow",
    "beige",
    "purple",
    "pink",
    "brown",
    "gray",
    "blackred",
    "blackwhite",
    "whiteblue",
  ]);

  let item = "",
    model = "",
    warmth = "",
    method = "";
  let colors = [];
  let motifid;

  for (let i = 0; i < parts.length; i++) {
    const raw = parts[i].toLowerCase();
    const token = raw.toLowerCase();

    if (token === "motifid" && !isNaN(parts[i + 1])) {
      motifid = parts[i + 1];
      i++;
      continue;
    }

    if (ITEMS.has(token)) item = raw;
    else if (MODELS.has(token)) model = raw;
    else if (WARMTHS.has(token)) warmth = raw;
    else if (METHODS.has(token)) method = raw;
    else if (COLORS.has(token)) colors.push(raw);
  }

  return {
    item,
    model,
    warmth,
    colors,
    method,
    ...(motifid ? { motifid } : {}),
  };
}
