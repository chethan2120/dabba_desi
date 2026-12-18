export const WHATSAPP_TEXT =
  "Hi Dabba Desi! I'd like to know more about your food and tiffin services.";

export function whatsAppUrl(extra?: string) {
  const text = extra ? `${WHATSAPP_TEXT}\n\n${extra}` : WHATSAPP_TEXT;
  return `https://wa.me/919980908399?text=${encodeURIComponent(text)}`;
}

export const PHONE_DISPLAY = "+91 9980908399";
export const PHONE_TEL = "tel:+919980908399";
export const EMAIL = "customerservice@queensrestaurant.com";
export const ADDRESS_LINE = "Queens, 52, Church Street, Bangalore, KA 560001 IN";
export const LOCATION_LINE = "Church Street, Bengaluru, Karnataka";
export const MAPS_QUERY = ADDRESS_LINE;
export const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&z=16&output=embed`;
export const MAPS_LINK = `https://maps.google.com/?q=${encodeURIComponent(MAPS_QUERY)}`;

/** Queen's Restaurant social accounts. A link with an empty url is not shown. */
export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/queens.since.1974/" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/QUEENSREST1974" },
  // No official X account was found. Paste its address here and the icon appears.
  { id: "x", label: "X", url: "" },
] as const;

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#food", label: "Food" },
  { href: "#menu", label: "Menu" },
  { href: "#plans", label: "Plans" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { href: "#why", label: "Why Dabba Desi" },
  { href: "#occasions", label: "Bulk orders" },
  { href: "#feedback", label: "Feedback" },
] as const;
