export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  /** Face centre as CSS object-position, plus a zoom so the circle crop is face-centred. */
  focus: string;
  zoom: number;
  ring: string;
  featured?: boolean;
};

export const team: TeamMember[] = [
  { name: "Akmal Naveed", role: "CEO", photo: "/images/team/akmal-naveed-ceo.jpg", focus: "47% 24%", zoom: 1.45, ring: "var(--logo-purple)", featured: true },
  { name: "Neha Raja", role: "Event Lead", photo: "/images/team/neha-raja.jpg", focus: "51% 27%", zoom: 1.7, ring: "var(--logo-orange)" },
  { name: "Sonehra Fazal", role: "Content Writer", photo: "/images/team/sonehra-fazal.jpg", focus: "50% 37%", zoom: 1.3, ring: "var(--logo-coral)" },
  { name: "Waqar Ahmed Paracha", role: "Production Head", photo: "/images/team/waqar-ahmed-paracha.png", focus: "46% 30%", zoom: 1.45, ring: "var(--logo-amber)" },
  { name: "Momina Qadir", role: "Graphic Designer", photo: "/images/team/momina-qadir.jpg", focus: "55% 36%", zoom: 1.4, ring: "var(--logo-blue)" },
  { name: "Saleema Jangjua", role: "Content Lead", photo: "/images/team/saleema-jangjua.png", focus: "53% 30%", zoom: 1.45, ring: "var(--brush-purple)" },
  { name: "Sahibzada Asim", role: "Operations Lead", photo: "/images/team/sahibzada-asim.jpg", focus: "50% 28%", zoom: 1.5, ring: "var(--logo-orange)" },
  { name: "Hashim Ali", role: "Event Manager", photo: "/images/team/hashim-ali.jpg", focus: "50% 18%", zoom: 1.6, ring: "var(--logo-coral)" },
  { name: "Saqib Choudry", role: "Event Architect", photo: "/images/team/saqib-choudry.jpg", focus: "52% 11%", zoom: 1.7, ring: "var(--logo-amber)" },
  { name: "Nadia Islam", role: "Finance Manager", photo: "/images/team/nadia-islam.jpg", focus: "52% 28%", zoom: 1.5, ring: "var(--logo-blue)" },
  { name: "Ajmal Naveed", role: "Event Manager", photo: "/images/team/ajmal-naveed.jpg", focus: "59% 20%", zoom: 2.4, ring: "var(--logo-purple)" },
];
