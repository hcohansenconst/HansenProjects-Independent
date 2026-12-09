/**
 * Contact links can be configured as a page-local anchor in the CMS data.
 * Keep those links working from every page by routing through the contact page.
 */
export function getContactHref(href?: string) {
  const target = href?.trim();
  if (!target) return "/kontak#kontak-kami";
  return target.startsWith("#") ? `/kontak${target}` : target;
}
