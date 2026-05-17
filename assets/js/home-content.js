/**
 * Apply data/cms.json home section to index.html DOM (browser).
 */
import { applyHomeContent as applyHomeContentToDoc } from "./home-content-apply.mjs";

export function applyHomeContent(home) {
  applyHomeContentToDoc(home, document);
}
