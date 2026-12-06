// EMPTY SLOT: add only real, permission-granted testimonials and customer logos here.
// Never invent quotes, names, logos, review counts, or results. The Home section stays hidden while both lists are empty.
export type Testimonial = { quote: string; attribution: string; business: string };
export type CustomerLogo = { name: string; src: string; width: number; height: number };

export const testimonials: Testimonial[] = [];
export const customerLogos: CustomerLogo[] = [];
