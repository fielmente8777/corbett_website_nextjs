import { isNewYearSeason } from "@/utils/season";

export const navData = {
  logo: "/logo.png",
  links: [
    {
      label: "Home",
      href: "/",
    },
    ...(isNewYearSeason() ? [{ label: "New Year 2027", href: "/new-year-2027" }] : []),
    {
      label: "Rooms & Cottages",
      href: "/accommodation",
    },
    {
      label: "Weddings",
      href: "/weddings",
    },
    {
      label: "Gallery",
      href: "/gallery",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],
};
