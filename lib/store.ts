/**
 * Store settings in one place. Values marked TBC are placeholders to confirm
 * with Séra before launch.
 */
export const store = {
  name: "Séra",
  /**
   * Demo mode: checkout says that no order is sent, and search engines are asked
   * not to index the site. Turn off at launch, once orders reach a real backend.
   */
  demo: true,
  /** The store's own multi-buy offer, applied automatically in the bag. */
  multiBuy: { minUnits: 2, rate: 0.15, label: "Buy any 2, save 15%" },
  delivery: {
    fee: 400, // TBC
    freeOver: 25000,
    colombo: "1–2 working days", // TBC
    islandwide: "2–4 working days", // TBC
    /** The same times as numbers, for search engines' shipping data. TBC. */
    days: { handling: [0, 1], transit: [1, 4] },
  },
  returnsDays: 14, // TBC
  /** Leave a value blank to hide it. WhatsApp is international format without "+", e.g. 94771234567. */
  contact: {
    email: "",
    phone: "",
    whatsapp: "",
    hours: "Monday to Saturday, 9am–6pm", // TBC
  },
  /** Registered business details, shown in the footer and on Contact once filled in. */
  business: {
    legalName: "",
    registration: "",
    address: "",
  },
  /** Profile URLs; blank ones are hidden from the footer. */
  social: { instagram: "", tiktok: "", facebook: "" },
};

export const hasContact = Boolean(store.contact.email || store.contact.phone || store.contact.whatsapp);
