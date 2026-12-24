// The client fills these in. Phone and address UI only renders when set.
// whatsapp: digits only, with country code, no plus sign (e.g. "923001234567").
export const site = {
  name: "Lahore Car Rental",
  tagline: "Self-Drive & With Driver",
  whatsapp: "",
  phone: "",
  address: "",
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
