import { Be_Vietnam_Pro } from "next/font/google";

// Geist has no Vietnamese subset; this face renders diacritics natively.
export const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
