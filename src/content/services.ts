export type Service = { name: string; title: string; description: string; points: string[] };

export const services: Service[] = [
  {
    name: "Website Development",
    title: "A website that turns visitors into customers",
    description:
      "Fast, mobile-friendly websites that explain your business clearly and make it easy to contact you or buy.",
    points: [
      "Business and portfolio websites",
      "Online stores",
      "Mobile-friendly design",
      "Search-friendly pages",
    ],
  },
  {
    name: "Mobile App Development",
    title: "Apps your customers will enjoy using",
    description:
      "Android and iOS apps for booking, ordering, learning or staying in touch with your customers.",
    points: [
      "Android and iOS apps",
      "Simple, clear screens",
      "Notifications and payments",
      "Publishing on app stores",
    ],
  },
  {
    name: "Custom Software and Web Apps",
    title: "Software made around how you work",
    description: "Dashboards, booking systems, billing tools and portals that save your team time.",
    points: [
      "Admin dashboards",
      "Customer portals",
      "Booking and billing tools",
      "Reports and exports",
    ],
  },
  {
    name: "Support and Maintenance",
    title: "We stay with you after launch",
    description:
      "Updates, fixes and improvements so your website or app keeps working and keeps growing.",
    points: [
      "Bug fixes",
      "Content and feature updates",
      "Regular backups",
      "Quick help when you need it",
    ],
  },
  {
    name: "Digital Marketing",
    title: "Bring the right customers to your business",
    description: "We plan and run marketing that matches your budget and shows you clear reports.",
    points: [
      "Search engine optimisation",
      "Social media management",
      "Google and Meta ads",
      "Content and email campaigns",
    ],
  },
  {
    name: "3D Experiences",
    title: "Interactive 3D visuals that make your brand stand out",
    description:
      "We design modern 3D-ready web sections, product showcases and motion-rich experiences that feel premium on every device.",
    points: [
      "3D hero sections and product highlights",
      "Interactive motion and depth effects",
      "Performance-friendly rendering approach",
      "Responsive layout for mobile and desktop",
    ],
  },
];

export const TRAINING_OPTION = "Training program";
export const enquiryOptions: string[] = [...services.map((s) => s.name), TRAINING_OPTION];
