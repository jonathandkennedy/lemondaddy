// One entry per Google Ads geo campaign. The slug is the URL path used as the campaign's Final URL.
export type Geo = {
  slug: string; // "" = statewide (served at /)
  name: string; // used in H1 / copy
  short: string; // compact label for chips
  h1: string;
  sub: string;
  areas: string[];
  officeNote?: string;
  title: string;
  description: string;
};

export const STATEWIDE: Geo = {
  slug: "",
  name: "California",
  short: "California",
  h1: "Is your car a lemon? Make the manufacturer buy it back.",
  sub: "Free case review from a California lemon law attorney. If your car qualifies, the manufacturer refunds you or replaces it, and pays our fees.",
  areas: ["Los Angeles", "San Diego", "Orange County", "Inland Empire", "Bay Area", "Sacramento", "Fresno", "Bakersfield", "Central Coast", "Ventura County"],
  title: "California Lemon Law Attorneys | Free Case Review | Lemon Daddy",
  description: "Car keeps going back to the dealer? See if it qualifies under California lemon law. Free case review, no fee unless you recover.",
};

export const GEOS: Geo[] = [
  {
    slug: "los-angeles",
    name: "Los Angeles",
    short: "Los Angeles",
    h1: "Los Angeles lemon law attorneys. Make them buy it back.",
    sub: "Your car keeps going back to the dealer and the problem keeps coming back. A Los Angeles lemon law attorney reviews your case free, and the manufacturer pays our fees if you win.",
    areas: ["San Fernando Valley", "Woodland Hills", "Van Nuys", "Burbank", "Glendale", "Pasadena", "Santa Clarita", "Long Beach", "Torrance", "Downtown LA"],
    officeNote: "Our office is on Ventura Blvd in Woodland Hills, in the San Fernando Valley.",
    title: "Los Angeles Lemon Law Attorneys | Free Case Review | Lemon Daddy",
    description: "Los Angeles lemon law attorneys based in Woodland Hills. Free case review, no fee unless you recover. Calls answered 24/7.",
  },
  {
    slug: "ventura-county",
    name: "Ventura County",
    short: "Ventura County",
    h1: "Ventura County lemon law attorneys. Get your money back.",
    sub: "Stuck with a new or leased car the dealer can't fix? A lemon law attorney minutes away in Woodland Hills reviews your case free.",
    areas: ["Thousand Oaks", "Simi Valley", "Oxnard", "Ventura", "Camarillo", "Moorpark", "Newbury Park", "Fillmore"],
    officeNote: "Our Woodland Hills office is just over the county line on Ventura Blvd.",
    title: "Ventura County Lemon Law Attorneys | Free Case Review | Lemon Daddy",
    description: "Ventura County lemon law help from attorneys in nearby Woodland Hills. Free case review, no fee unless you recover.",
  },
  {
    slug: "orange-county-inland-empire",
    name: "Orange County & the Inland Empire",
    short: "OC & Inland Empire",
    h1: "Orange County & Inland Empire lemon law attorneys.",
    sub: "If the dealer can't fix your new or leased car, California law can make the manufacturer buy it back. Free case review, and you never pay our fees out of pocket.",
    areas: ["Anaheim", "Irvine", "Santa Ana", "Huntington Beach", "Riverside", "San Bernardino", "Corona", "Ontario", "Rancho Cucamonga", "Temecula"],
    title: "Orange County & Inland Empire Lemon Law Attorneys | Lemon Daddy",
    description: "Lemon law attorneys for Orange, Riverside and San Bernardino counties. Free case review, no fee unless you recover.",
  },
  {
    slug: "san-diego",
    name: "San Diego",
    short: "San Diego",
    h1: "San Diego lemon law attorneys. Make them buy it back.",
    sub: "Repeat repairs, same problem? A California lemon law attorney reviews your San Diego case for free. If you win, the manufacturer pays our fees.",
    areas: ["San Diego", "Chula Vista", "Oceanside", "Escondido", "Carlsbad", "El Cajon", "San Marcos", "Vista"],
    title: "San Diego Lemon Law Attorneys | Free Case Review | Lemon Daddy",
    description: "San Diego lemon law attorneys. Free case review, no fee unless you recover, calls answered 24/7.",
  },
];

export const getGeo = (slug: string) => GEOS.find((g) => g.slug === slug);
