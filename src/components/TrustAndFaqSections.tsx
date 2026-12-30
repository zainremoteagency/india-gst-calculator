import React, { useState } from 'react';
import { ChevronDown, ExternalLink, Mail } from 'lucide-react';
import { FAQ_ITEMS, RELATED_TOOLS } from '../data/gstData';

export type TrustTab = 'about' | 'privacy' | 'terms' | 'disclaimer' | 'contact';

interface TrustAndFaqSectionsProps {
  activeTrustTab: TrustTab;
  setActiveTrustTab: (tab: TrustTab) => void;
}

const TRUST_TABS: { id: TrustTab; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'contact', label: 'Contact' },
];

export const TrustAndFaqSections: React.FC<TrustAndFaqSectionsProps> = ({
  activeTrustTab,
  setActiveTrustTab,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-10">
      {/* FAQ Accordion */}
      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <h2
          id="faq-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Clear answers on Indian GST formulas, GST 2.0 slab changes, and tax invoice splits.
        </p>

        <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600 sm:px-5"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-emerald-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3.5 text-xs leading-relaxed text-slate-700 sm:px-5 sm:text-sm">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Tools */}
      <section
        aria-labelledby="related-tools-heading"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <h2
          id="related-tools-heading"
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Related Indian Finance Calculators
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Explore companion financial planning utilities built with the same fast, client-side precision.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {RELATED_TOOLS.map((tool) => (
            <a
              key={tool.title}
              href={tool.href}
              onClick={(e) => {
                if (tool.href === '#') {
                  e.preventDefault();
                }
              }}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5 transition-colors hover:border-emerald-600/50 hover:bg-emerald-50/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-emerald-700">
                    {tool.statusLabel}
                  </span>
                  <ExternalLink
                    className="h-4 w-4 text-slate-400 transition-colors group-hover:text-emerald-700"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-emerald-900">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {tool.description}
                </p>
              </div>
              <span className="mt-3 text-xs font-semibold text-slate-700 group-hover:text-emerald-700">
                {tool.href === '#' ? 'Deployment link pending' : 'Open Calculator'}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Trust & Legal Information (In-App Tabbed View) */}
      <section
        id="trust"
        aria-labelledby="trust-heading"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
      >
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="trust-heading"
              className="text-xl font-bold tracking-tight text-slate-900"
            >
              Trust, Privacy &amp; Contact
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Transparency policies for GSTCalc India (india-gst-calculator.pages.dev)
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Trust and legal pages"
            className="flex flex-wrap gap-1.5"
          >
            {TRUST_TABS.map((tab) => {
              const active = activeTrustTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTrustTab(tab.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                    active
                      ? 'bg-[#0B162C] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 text-sm leading-relaxed text-slate-700">
          {activeTrustTab === 'about' && (
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900">About GSTCalc India</h3>
              <p>
                GSTCalc India is a fast, browser-based Goods and Services Tax calculator built for Indian freelancers, MSMEs, accountants, and shoppers. It supports both exclusive (Add GST) and inclusive (Reverse GST) calculations with full CGST, SGST, and IGST splits updated for India&apos;s GST 2.0 slab structure.
              </p>
              <p className="text-xs text-slate-500">
                All math runs locally in your browser with zero server calls, zero login walls, and instant Indian Rupee (en-IN) formatting.
              </p>
            </div>
          )}

          {activeTrustTab === 'privacy' && (
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900">Privacy Policy</h3>
              <p>
                We respect your financial privacy. GSTCalc India does not collect, store, or transmit any invoice amounts, quantities, discounts, or tax figures you enter into the calculator—all calculations occur strictly inside your browser session.
              </p>
              <p>
                Standard web hosting logs (such as anonymized Cloudflare edge request metrics) may operate at the infrastructure level. When approved third-party advertising units are enabled inside designated Advertisement slots, standard ad network cookie disclosures apply without intrusive popunders or tracking overlays.
              </p>
            </div>
          )}

          {activeTrustTab === 'terms' && (
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900">Terms of Use</h3>
              <p>
                By using GSTCalc India at{' '}
                <span className="font-mono text-xs text-slate-800">
                  https://india-gst-calculator.pages.dev/
                </span>
                , you agree to use the calculator for lawful personal and commercial estimation purposes. The tool is provided &ldquo;as is&rdquo; without warranties of merchantability or fitness for statutory tax filing.
              </p>
              <p>
                Users remain solely responsible for verifying invoice numbers, HSN/SAC codes, place-of-supply rules, and GSTR-1/GSTR-3B return figures prior to submission.
              </p>
            </div>
          )}

          {activeTrustTab === 'disclaimer' && (
            <div className="space-y-2.5">
              <h3 className="text-base font-bold text-slate-900">Tax &amp; Legal Disclaimer</h3>
              <p>
                GSTCalc India is an educational and calculation aid and does not constitute tax, accounting, or legal advice. Tax slabs—including the September 2025 GST 2.0 rate changes (5%, 18%, and 40% demerit rate)—are subject to periodic circulars from the Central Board of Indirect Taxes and Customs (CBIC) and the GST Council.
              </p>
              <p>
                Always verify the applicable HSN/SAC code, cess, or reverse-charge applicability on the official GST portal (gst.gov.in) or consult a qualified Chartered Accountant.
              </p>
            </div>
          )}

          {activeTrustTab === 'contact' && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">Contact Us</h3>
              <p>
                Have feedback, a slab update suggestion, or a partnership inquiry? Reach out directly by email and we will respond promptly.
              </p>
              <a
                href="mailto:nexusempire48@gmail.com"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                nexusempire48@gmail.com
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
