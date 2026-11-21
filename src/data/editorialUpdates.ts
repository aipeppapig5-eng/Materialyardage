export interface EditorialUpdateItem {
  date: string;
  isoDate: string;
  category: string;
  title: string;
  summary: string;
}

export const EDITORIAL_UPDATES: EditorialUpdateItem[] = [
  {
    date: 'November 21, 2026',
    isoDate: '2026-11-21',
    category: 'Architecture & Accuracy',
    title: 'Per-Route Technical Reference & Legal Compliance Calibration',
    summary:
      'Expanded technical specification tables across concrete, masonry, soil, gravel, and textile tools; added standalone Terms of Service, Engineering Disclaimer, and GDPR Cookie Consent controls.',
  },
  {
    date: 'November 18, 2026',
    isoDate: '2026-11-18',
    category: 'Landscaping & Yard Tools',
    title: '18-Calculator Yard, Soil & Hardscape Sub-Cluster Calibration',
    summary:
      'Calibrated bulk soil blends (4×4 and 4×8 raised beds), tapered pot frustum dry-quart conversions, decomposed granite compaction factors (15%–20%), Southern pine straw bale yields, grass seed rates, and fence post concrete bag volumes.',
  },
  {
    date: 'November 12, 2026',
    isoDate: '2026-11-12',
    category: 'Engineering Guides',
    title: 'Crushed Stone Size Chart & Concrete Bag Yield Tables Published',
    summary:
      'Added comparative gradation data for #57 stone, crusher run, #4 drainage stone, and pea gravel alongside 40-lb, 60-lb, and 80-lb pre-mixed concrete yields per cubic yard.',
  },
  {
    date: 'November 5, 2026',
    isoDate: '2026-11-05',
    category: 'Masonry & Textiles',
    title: 'Retaining Wall Drainage Chimney & 2D Fabric Bolt Optimizer',
    summary:
      'Updated gravity retaining wall calculators with buried starter-course rules and 12-inch washed stone backfill chimneys; refined 2D textile bin-packing for vertical pattern repeats and usable selvedge widths.',
  },
];
