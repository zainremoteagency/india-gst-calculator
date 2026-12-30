import type { CalculationMode, SupplyType } from '../utils/gstMath';

export interface QuickExample {
  id: string;
  label: string;
  sublabel: string;
  amount: number;
  quantity: number;
  discountPct: number;
  gstRate: number;
  mode: CalculationMode;
  supplyType: SupplyType;
}

export interface GstSlabInfo {
  rate: number;
  name: string;
  gst2Note: string;
  cgstSgst: string;
  igst: string;
  categories: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GST_RATES = [0, 5, 12, 18, 28, 40] as const;

export const QUICK_EXAMPLES: QuickExample[] = [
  {
    id: 'ex-1000-18',
    label: '₹1,000 at 18%',
    sublabel: 'Add GST · Intra-state',
    amount: 1000,
    quantity: 1,
    discountPct: 0,
    gstRate: 18,
    mode: 'add',
    supplyType: 'intra',
  },
  {
    id: 'ex-11800-reverse',
    label: '₹11,800 at 18%',
    sublabel: 'Remove GST · Inclusive',
    amount: 11800,
    quantity: 1,
    discountPct: 0,
    gstRate: 18,
    mode: 'remove',
    supplyType: 'intra',
  },
  {
    id: 'ex-5000-5',
    label: '₹5,000 at 5%',
    sublabel: 'Add GST · Essential slab',
    amount: 5000,
    quantity: 1,
    discountPct: 0,
    gstRate: 5,
    mode: 'add',
    supplyType: 'inter',
  },
  {
    id: 'ex-25000-40',
    label: '₹25,000 at 40%',
    sublabel: 'Add GST · GST 2.0 Demerit',
    amount: 25000,
    quantity: 1,
    discountPct: 10,
    gstRate: 40,
    mode: 'add',
    supplyType: 'inter',
  },
];

export const GST_SLABS: GstSlabInfo[] = [
  {
    rate: 0,
    name: 'Exempt / Nil Rate',
    gst2Note: 'Unchanged essential relief',
    cgstSgst: '0% + 0%',
    igst: '0%',
    categories: 'Unpacked food grains, fresh fruits & vegetables, milk, bread, salt, healthcare & basic education services.',
  },
  {
    rate: 5,
    name: 'Merit / Essential Slab',
    gst2Note: 'Expanded under GST 2.0 (Sep 2025)',
    cgstSgst: '2.5% + 2.5%',
    igst: '5%',
    categories: 'Packaged food staples, edible oils, household essentials, budget apparel, footwear, medicines, and economy transport.',
  },
  {
    rate: 12,
    name: 'Legacy Transitional Slab',
    gst2Note: 'Mostly merged into 5% / 18% (Sep 2025)',
    cgstSgst: '6% + 6%',
    igst: '12%',
    categories: 'Legacy invoices, transitional contracts, and specific notified processed food or works-contract categories.',
  },
  {
    rate: 18,
    name: 'Standard Rate Slab',
    gst2Note: 'Primary GST 2.0 standard rate',
    cgstSgst: '9% + 9%',
    igst: '18%',
    categories: 'IT & SaaS services, consulting, electronics, appliances, restaurant dining, FMCG, and most B2B commercial supplies.',
  },
  {
    rate: 28,
    name: 'Legacy High-Tax Slab',
    gst2Note: 'Mostly shifted to 18% or 40% (Sep 2025)',
    cgstSgst: '14% + 14%',
    igst: '28%',
    categories: 'Historical pre-reform billing, legacy durable invoices, and notified transitional items.',
  },
  {
    rate: 40,
    name: 'GST 2.0 Demerit / Sin Slab',
    gst2Note: 'Introduced in Sep 2025 reform',
    cgstSgst: '20% + 20%',
    igst: '40%',
    categories: 'Aerated & caffeinated beverages, tobacco, pan masala, luxury automobiles, high-end motorcycles, and racing/gaming supplies.',
  },
];

export const INVOICE_CHECKLIST = [
  {
    title: 'Supplier Name, Address & 15-Digit GSTIN',
    detail: 'Verify the 2-digit state code, 10-character PAN, entity code, and check digit on the header.',
  },
  {
    title: 'Unique Sequential Invoice Number & Date',
    detail: 'Must not exceed 16 characters and must follow a continuous financial-year series.',
  },
  {
    title: 'Recipient Details & Place of Supply',
    detail: 'Include buyer GSTIN for B2B Input Tax Credit (ITC) and state code to determine CGST+SGST vs IGST.',
  },
  {
    title: 'HSN (Goods) or SAC (Services) Code',
    detail: '4-digit or 6-digit HSN/SAC classification based on annual aggregate turnover thresholds.',
  },
  {
    title: 'Taxable Value After Pre-GST Discounts',
    detail: 'Show gross amount, trade discount deducted under Section 15, and resulting net taxable value.',
  },
  {
    title: 'Itemized GST Rate & Tax Split',
    detail: 'Display CGST + SGST separately for intra-state or IGST for inter-state supplies, plus reverse charge status if applicable.',
  },
  {
    title: 'Authorized Signature & E-Invoice IRN/QR',
    detail: 'Required for businesses crossing the e-invoicing turnover threshold; digital signature allowed.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I calculate GST from a base amount (Add GST)?',
    answer:
      'To add GST to an exclusive base price, multiply the taxable base amount by the GST rate and divide by 100: GST = Base × (Rate / 100). Add that GST amount to the base price to get the Grand Total. For example, ₹1,000 at 18% GST gives ₹180 GST and a ₹1,180 total.',
  },
  {
    question: 'How do I remove GST from an inclusive price (Reverse GST)?',
    answer:
      'To extract GST from a GST-inclusive amount, divide the total by (100 + Rate) and multiply by 100: Base Amount = Total × 100 / (100 + Rate). Then subtract the base amount from the total: GST = Total − Base Amount. For example, ₹1,180 inclusive of 18% GST equals ₹1,000 base and ₹180 GST.',
  },
  {
    question: 'What changed in India GST 2.0 (September 2025 reform)?',
    answer:
      "Under India's GST 2.0 rate rationalization enacted in September 2025, most everyday goods and consumer categories were consolidated into the 5% and 18% slabs, while luxury and sin/demerit items were grouped into a unified 40% demerit rate. Legacy 12% and 28% slabs remain available in this calculator for older invoices and transitional or notified categories.",
  },
  {
    question: 'What is the difference between CGST, SGST, and IGST?',
    answer:
      'CGST (Central GST) and SGST (State GST) apply equally on intra-state supplies within the same state or union territory—each receives exactly half of the total GST rate. IGST (Integrated GST) applies at the full GST rate on inter-state supplies, imports, and supplies involving SEZ units.',
  },
  {
    question: 'When should I choose Intra-state vs Inter-state supply?',
    answer:
      "Select Intra-state (CGST + SGST) when the supplier's registered location and the buyer's place of supply are in the same Indian state or union territory. Select Inter-state (IGST) when goods or services move across state borders or for import/export transactions.",
  },
  {
    question: 'How does a pre-GST discount affect GST calculation?',
    answer:
      'Under Section 15 of the CGST Act, trade or invoice discounts agreed before or at the time of supply are deducted from the gross value before calculating GST. Our calculator applies your Discount % first to determine the net taxable value, then computes GST on the discounted amount.',
  },
  {
    question: 'What is the 40% GST slab in India?',
    answer:
      'Introduced under GST 2.0 in September 2025, the 40% rate applies to designated sin and demerit goods such as aerated sugary beverages, tobacco products, pan masala, and high-end luxury vehicles, replacing the complex legacy 28% plus compensation cess structure for several items.',
  },
  {
    question: 'Is GST calculated per unit or on the total quantity?',
    answer:
      'On a GST tax invoice, GST is computed on the total taxable line value (Unit Price × Quantity minus pre-GST discount), which ensures rounding accuracy across multi-unit orders. Enter both Unit Amount and Quantity in GSTCalc India to get the exact line-item breakdown.',
  },
  {
    question: 'What details are mandatory on a valid GST tax invoice in India?',
    answer:
      "Under Rule 46 of CGST Rules, a valid tax invoice must include the supplier's GSTIN, a unique sequential invoice number, date, recipient details and GSTIN (for B2B), HSN or SAC codes, taxable value after discounts, GST rate and CGST/SGST or IGST amounts, place of supply, and authorized signature or e-invoice IRN/QR code where applicable.",
  },
  {
    question: 'Are my entered amounts saved or sent to any server?',
    answer:
      'No. GSTCalc India runs 100% locally inside your browser using client-side JavaScript. Your amounts, quantities, and invoice summaries are never uploaded, stored on a server, or shared with third parties.',
  },
];

export const RELATED_TOOLS = [
  {
    title: 'India Income Tax Calculator',
    description: 'Compare Old vs New Tax Regime slabs, standard deduction, Section 87A rebate, and cess.',
    href: '#',
    statusLabel: 'Personal Finance Tool',
  },
  {
    title: 'India SIP Calculator',
    description: 'Project mutual fund systematic investment returns, wealth gain, and inflation-adjusted corpus.',
    href: '#',
    statusLabel: 'Wealth Planning Tool',
  },
];
