
import type { RestaurantConfig } from "../types/restaurant";

export const restaurantConfig: RestaurantConfig = {
  demoMode: true,
  name: "Foodies Hub",
  tagline: "Good food. Good company.",
  description:
    "A Cairo neighborhood grill concept serving burgers, pizza, pasta, barbecue, and familiar sides.",

  logo: "/logo/foodies-hub-logo.webp",
  heroImage: "/images/hero/restaurant-interior.jpg",
  socialPreviewImage: "/images/hero/restaurant-interior.jpg",

  contact: {
    phone: "+20 127 3749 157",
    whatsapp: "",
    email: "ahmedatttef32@gmail.com",
    address: "New Cairo, Egypt",
  },
  deliveryFee: null,

  openingHours: [
    {
      days: "Daily",
      openingTime: "12:00 PM",
      closingTime: "11:00 PM",
    },
  ],

};
