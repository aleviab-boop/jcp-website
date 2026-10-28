import { commerceResources } from "../client/src/content/commerceResources";
import { portfolioSections } from "../client/src/content/portfolioSections";
import { productPages } from "../client/src/content/productPages";

/** Only reviewed static content: never dynamic slugs, auth, utilities or DB-fed lists. */
export const staticSSRPaths: readonly string[] = [
  "/solutions",
  "/products",
  "/portfolio",
  "/resources",
  ...commerceResources.map(page => page.path),
  ...portfolioSections.map(section => `/portfolio/${section.id}`),
  ...productPages.map(product => `/products/${product.slug}`),
];
const allowed = new Set(staticSSRPaths);
export function shouldRenderPage(path: string): boolean {
  const pathname = path.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";
  return allowed.has(pathname);
}
