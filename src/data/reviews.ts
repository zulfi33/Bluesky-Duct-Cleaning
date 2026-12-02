export type StarRating = 1 | 2 | 3 | 4 | 5;

export interface CustomerReviewItem {
  id: string;
  customerName: string;
  serviceLabel: string;
  rating: StarRating;
  quote: string;
}

/**
 * INTERNAL CUSTOMER REVIEW DATA (DISPLAY-ONLY)
 * Managed exclusively within this file. Sample testimonials below can be
 * manually replaced with verified customer feedback and ratings as collected.
 */
export const CUSTOMER_REVIEWS: CustomerReviewItem[] = [
  {
    id: 'review-1',
    customerName: 'Michael Anderson',
    serviceLabel: 'Air Duct Cleaning',
    rating: 5,
    quote:
      'The technicians arrived on time, explained the duct cleaning steps clearly, and left our vents and surrounding rooms spotless. Airflow throughout the house feels noticeably fresher.',
  },
  {
    id: 'review-2',
    customerName: 'Sarah Johnson',
    serviceLabel: 'Dryer Vent Cleaning',
    rating: 5,
    quote:
      'Our dryer was taking two cycles to dry a single load. After BlueSky cleared out the lint buildup from the vent line to the exterior cap, drying times returned to normal right away.',
  },
  {
    id: 'review-3',
    customerName: 'James Wilson',
    serviceLabel: 'HVAC + Dryer Vent Bundle',
    rating: 5,
    quote:
      'Booking the HVAC and dryer vent bundle saved us time and money. Everything was handled in one organized visit with clear pricing and zero surprises.',
  },
  {
    id: 'review-4',
    customerName: 'Emily Carter',
    serviceLabel: 'Chimney Cleaning',
    rating: 5,
    quote:
      'Very respectful of our living room and fireplace hearth. They used protective floor coverings, swept the flue thoroughly, and walked us through the inspection findings.',
  },
  {
    id: 'review-5',
    customerName: 'Robert Miller',
    serviceLabel: 'HVAC Cleaning',
    rating: 5,
    quote:
      'Thorough inspection and cleaning of our HVAC system and accessible components. The crew worked cleanly and answered all of our maintenance questions.',
  },
  {
    id: 'review-6',
    customerName: 'Jessica Thompson',
    serviceLabel: 'Dryer Vent Cleaning',
    rating: 5,
    quote:
      'Quick scheduling, clear communication from start to finish, and great attention to detail on the exterior dryer vent termination. Glad we got this taken care of.',
  },
];
