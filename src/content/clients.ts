export type Client = { name: string; logo: string };

const logo = (file: string) => `/images/clients/${file}`;

export const clients: Client[] = [
  { name: "MICHELIN", logo: logo("michelin.png") },
  { name: "United Nations", logo: logo("united-nations.png") },
  { name: "Jazz", logo: logo("jazz.png") },
  { name: "Beaconhouse", logo: logo("beaconhouse.png") },
  { name: "COMSATS University Islamabad", logo: logo("comsats.jpg") },
  { name: "Maarif Schools", logo: logo("maarif-schools.png") },
  { name: "Accelerate Prosperity", logo: logo("accelerate-prosperity.png") },
  { name: "Aga Khan Agency for Habitat Pakistan", logo: logo("akah-pakistan.png") },
  { name: "AKRSP", logo: logo("akrsp.png") },
  { name: "Shifa College of Medical Technology", logo: logo("shifa-college.png") },
  { name: "Pak Punjab Tyres", logo: logo("pak-punjab-tyres.png") },
  { name: "Khyber Pakhtunkhwa Culture & Tourism Authority", logo: logo("kp-culture-tourism.png") },
  { name: "Blue World City", logo: logo("blue-world-city.png") },
  { name: "Eat Food", logo: logo("eat-food.png") },
];
