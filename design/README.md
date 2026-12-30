# Design Notes — GSTCalc India

## Google Stitch Design Direction

- **Visual Theme:** Deep Navy (`#0B162C` / `#112240`) + Emerald (`#059669` / `#10B981`) premium fintech aesthetic on a crisp cool-slate canvas (`#F4F7FB`) with elevated white cards (`#FFFFFF`).
- **Typography:**
  - **Display & Headings:** `Plus Jakarta Sans`
  - **Body Copy:** `DM Sans`
  - **Currency, Tax Rates & Worked Formulas:** `JetBrains Mono` with `tabular-nums` for vertical alignment of `₹` amounts.
- **Layout & Craft Principles:**
  - Clean 3-zone top navigation bar (`GSTCalc India` wordmark, concise links, single `Calculate GST` CTA).
  - High-contrast 2-column live calculator card separating inputs (left) from instant breakdown, SVG donut/bar chart, worked formula, and export actions (right).
  - Dedicated `@media print` stylesheet producing a clean, ink-friendly GST invoice calculation slip while hiding navigation and ad containers.
  - WCAG AA contrast, 40px+ touch targets, visible `focus-visible` outlines, and `prefers-reduced-motion` support.
