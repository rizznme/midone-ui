// For things that aren't pressed (Badge, Alert): the shared surface without its hover classes.
export const still = (classes) =>
  JSON.parse(JSON.stringify(classes), (_, v) => (typeof v === "string" ? v.split(" ").filter((c) => !c.includes("hover:")).join(" ") : v));
