// "Node.js Essential Training" -> "node-js-essential-training"
export function certificationSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
