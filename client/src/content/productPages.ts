import { retailProductPages } from "./productsRetail";
import { sharedProductPages } from "./productsShared";

export const productPages = [...retailProductPages, ...sharedProductPages];
export function getProductPage(slug: string) {
  return productPages.find(product => product.slug === slug);
}
