// Make landers for the "Vehicle Make" campaign: /lemon-law/[make]/
// "problems" lists only issues from Lemon Daddy's own published case studies, or generic warranty
// categories. Do not add brand defect claims that the firm has not published.
export type Make = {
  slug: string;
  name: string;
  group?: string; // label for multi-brand pages
  problems: string[];
  models: string[];
};

const GENERIC = ["Engine or transmission repairs that don't hold", "Electrical faults and warning lights", "Infotainment, camera and sensor failures", "Leaks, noises and vibrations the dealer can't fix"];

export const MAKES: Make[] = [
  { slug: "chevrolet", name: "Chevrolet", problems: ["Braking noise and repeat repairs (Silverado)", "EV battery and charging warnings", "Transmission and powertrain problems", "Electrical faults and warning lights"], models: ["Silverado", "Tahoe", "Equinox", "Traverse", "Blazer EV", "Colorado", "Trax"] },
  { slug: "gmc", name: "GMC", problems: ["Overheating and A/C failure (Yukon XL)", "Suspension, transmission and electrical faults (Yukon)", "Repeat check-engine visits", "Infotainment and camera failures"], models: ["Sierra", "Yukon", "Yukon XL", "Acadia", "Canyon", "Hummer EV"] },
  { slug: "cadillac", name: "Cadillac", problems: ["Electrical failures (Escalade)", "Steering, Super Cruise and transmission faults", "Door lock, alignment and traction control defects", "Screen and infotainment failures"], models: ["Escalade", "Lyriq", "XT5", "XT6", "CT5"] },
  { slug: "ford", name: "Ford", problems: ["Transmission problems (F-150, Ranger)", "Electrical and accessory defects (F-150)", "Backup camera failures", "Repeat check-engine and powertrain repairs"], models: ["F-150", "Bronco", "Explorer", "Ranger", "Maverick", "Mustang Mach-E", "Expedition"] },
  { slug: "jeep", name: "Jeep", problems: GENERIC, models: ["Wrangler", "Grand Cherokee", "Gladiator", "Compass", "Wrangler 4xe", "Grand Cherokee 4xe"] },
  { slug: "ram", name: "Ram", problems: GENERIC, models: ["1500", "2500", "3500", "ProMaster"] },
  { slug: "dodge-chrysler", name: "Dodge & Chrysler", group: "Dodge / Chrysler", problems: GENERIC, models: ["Durango", "Charger", "Hornet", "Pacifica", "Pacifica Hybrid"] },
  { slug: "tesla", name: "Tesla", problems: ["Recurring battery defects (Model S)", "Falcon Wing door, suspension and charging faults (Model X)", "Water leaks and drive inverter failures (Model Y)", "Phantom braking and repeat over-the-air fixes"], models: ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck"] },
  { slug: "nissan", name: "Nissan", problems: GENERIC, models: ["Altima", "Rogue", "Sentra", "Pathfinder", "Frontier", "Ariya"] },
  { slug: "hyundai", name: "Hyundai", problems: ["Oil consumption and engine problems (Sonata)", ...GENERIC.slice(1)], models: ["Sonata", "Tucson", "Santa Fe", "Palisade", "Elantra", "Ioniq 5"] },
  { slug: "kia", name: "Kia", problems: GENERIC, models: ["Telluride", "Sorento", "Sportage", "Forte", "K5", "EV6", "EV9"] },
  { slug: "toyota", name: "Toyota", problems: ["Fuel leak (Tundra)", ...GENERIC.slice(1)], models: ["Tundra", "Tacoma", "RAV4", "Highlander", "Camry", "Grand Highlander"] },
  { slug: "honda", name: "Honda", problems: GENERIC, models: ["CR-V", "Pilot", "Accord", "Civic", "Odyssey", "Prologue"] },
  { slug: "bmw", name: "BMW", problems: ["Engine, electrical and brake defects (430i)", "Repeat warning lights and software faults", "Transmission and powertrain repairs that don't hold", "Infotainment and sensor failures"], models: ["X5", "X3", "3 Series", "4 Series", "iX", "i4", "X1"] },
  { slug: "mercedes-benz", name: "Mercedes-Benz", problems: GENERIC, models: ["GLE", "GLC", "C-Class", "E-Class", "EQS", "EQE", "S-Class"] },
  { slug: "volkswagen", name: "Volkswagen", problems: ["High-voltage electrical warnings (ID.4)", "Powertrain problems (Tiguan)", ...GENERIC.slice(2)], models: ["ID.4", "Atlas", "Tiguan", "Jetta", "Taos"] },
  { slug: "audi", name: "Audi", problems: ["Check engine light and long shop stays (RS6)", "Usage-offset disputes on repurchase (A6)", ...GENERIC.slice(1, 3)], models: ["Q5", "Q7", "A4", "A6", "e-tron", "Q8"] },
  { slug: "land-rover", name: "Land Rover", problems: ["Coolant and door defects (Range Rover)", "Electrical faults and warning lights", "Repeat warning lights and software faults", "Infotainment and camera failures"], models: ["Range Rover", "Range Rover Sport", "Defender", "Discovery", "Velar"] },
  { slug: "porsche", name: "Porsche", problems: ["Check engine light, 100+ days in shop (Cayenne)", "Engine, transmission and camera faults (Cayenne)", "Repeat warning lights and software faults", "Electrical faults and warning lights"], models: ["Cayenne", "Macan", "Taycan", "911", "Panamera"] },
  { slug: "rivian", name: "Rivian", problems: GENERIC, models: ["R1S", "R1T", "R2"] },
];

export const getMake = (slug: string) => MAKES.find((m) => m.slug === slug);
