// Single source of truth for firm facts. Everything here was taken from lemondaddy.com (Dec 2026).
// Change a fact here and every page picks it up.

export const ASSET_BASE = "https://lemondaddy.com/assets"; // run scripts/pull-assets.sh and switch to "/assets" to self-host

export const SITE = {
  brand: "Lemon Daddy",
  firm: "Drake Law Group",
  domain: "go.lemondaddy.com",
  mainSite: "https://lemondaddy.com",
  phoneE164: process.env.NEXT_PUBLIC_PHONE_E164 || "+18886447110",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "(888) 644-7110",
  email: "lemondaddy@drakelawgroup.com",
  address: {
    street: "19935 Ventura Blvd, Suite 202",
    city: "Woodland Hills",
    state: "CA",
    zip: "91364",
  },
  responsibleAttorney: "Benjamin Drake",
  logo: `${ASSET_BASE}/brand/lemon-daddy-logo.svg`,
  privacyUrl: "https://lemondaddy.com/privacy-policy/",
  termsUrl: "https://lemondaddy.com/terms-of-use/",
};

export const ATTORNEYS = [
  {
    name: "Benjamin Drake",
    title: "Founder",
    img: `${ASSET_BASE}/team/benjamin-drake.webp`,
    admitted: "Admitted in California, 2006",
    bar: "243207",
  },
  {
    name: "Tarek Zohdy",
    title: "Managing Attorney",
    img: `${ASSET_BASE}/team/tarek-zohdy.webp`,
    admitted: "Admitted in California, 2006",
    bar: "247775",
  },
  {
    name: "Marisa Mittelman",
    title: "Lead Pre-Litigation Attorney",
    img: `${ASSET_BASE}/team/marisa-mittelman.webp`,
    admitted: "Admitted in California, 2014",
    bar: "300321",
  },
  {
    name: "Laura Goolsby",
    title: "Senior Counsel",
    img: `${ASSET_BASE}/team/laura-goolsby.webp`,
    admitted: "Admitted in California, 2018",
    bar: "321721",
  },
];

export const calbarUrl = (bar: string) => `https://apps.calbar.ca.gov/attorney/Licensee/Detail/${bar}`;

// Case studies published on lemondaddy.com/post/casestudies/
export type CaseResult = { amount: string; vehicle: string; issue: string; outcome: string; make: string };
export const CASE_RESULTS: CaseResult[] = [
  { amount: "$180,500", vehicle: "2023 Land Rover Range Rover", issue: "Coolant and door defects", outcome: "Repurchase", make: "land-rover" },
  { amount: "$153,033", vehicle: "2021 Audi RS6 Avant", issue: "Check engine light, 90+ days in shop", outcome: "Buyback, no lawsuit", make: "audi" },
  { amount: "$116,964", vehicle: "2022 Porsche Cayenne (leased)", issue: "Check engine light, 114 days in shop", outcome: "Repurchase", make: "porsche" },
  { amount: "$86,301", vehicle: "2023 Toyota Tundra Platinum", issue: "Fuel leak", outcome: "Settlement", make: "toyota" },
  { amount: "$78,352", vehicle: "2018 Tesla Model S 100D", issue: "Recurring battery defect", outcome: "Repurchase", make: "tesla" },
  { amount: "$66,582", vehicle: "2023 Cadillac Escalade", issue: "Electrical failure", outcome: "Repurchase", make: "cadillac" },
  { amount: "$63,725", vehicle: "2023 GMC Yukon XL", issue: "Overheating, A/C failure", outcome: "Repurchase", make: "gmc" },
  { amount: "$62,633", vehicle: "2022 Volkswagen ID.4", issue: "High-voltage electrical warnings", outcome: "Repurchase", make: "volkswagen" },
  { amount: "$60,508", vehicle: "2022 BMW 430i Convertible", issue: "Engine, electrical and brake defects", outcome: "Repurchase plus civil penalties", make: "bmw" },
  { amount: "$58,903", vehicle: "2023 Tesla Model X", issue: "Falcon Wing doors, suspension, charging", outcome: "Buyback", make: "tesla" },
  { amount: "$55,187", vehicle: "2019 Ford F-150", issue: "Electrical defects", outcome: "Buyback", make: "ford" },
  { amount: "$54,287", vehicle: "2022 Chevrolet Silverado 2500", issue: "Braking noise, repeat repairs", outcome: "Buyback", make: "chevrolet" },
  { amount: "$51,849", vehicle: "2021 Ford F-150", issue: "Transmission", outcome: "Repurchase", make: "ford" },
  { amount: "$48,224", vehicle: "2021 Ford Ranger", issue: "Transmission", outcome: "Repurchase", make: "ford" },
  { amount: "$45,288", vehicle: "2023 Tesla Model Y", issue: "Water leak, drive inverter", outcome: "Repurchase", make: "tesla" },
  { amount: "$45,000", vehicle: "2023 GMC Yukon", issue: "Suspension, transmission, electrical", outcome: "Cash-and-keep settlement", make: "gmc" },
];

export const RESULTS_DISCLAIMER =
  "Case studies published by Lemon Daddy. Each case depends on its own facts. Prior results do not guarantee a similar outcome.";

export const VEHICLE_MAKES = [
  "Acura", "Alfa Romeo", "Audi", "BMW", "Buick", "Cadillac", "Chevrolet", "Chrysler", "Dodge", "Fiat", "Ford",
  "Genesis", "GMC", "Honda", "Hyundai", "Infiniti", "Jaguar", "Jeep", "Kia", "Land Rover", "Lexus", "Lincoln",
  "Lucid", "Maserati", "Mazda", "Mercedes-Benz", "Mini", "Mitsubishi", "Nissan", "Polestar", "Porsche", "Ram",
  "Rivian", "Subaru", "Tesla", "Toyota", "Volkswagen", "Volvo", "Other",
];

const thisYear = new Date().getFullYear();
export const VEHICLE_YEARS = Array.from({ length: 12 }, (_, i) => String(thisYear + 1 - i));
