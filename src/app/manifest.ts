import type { MetadataRoute } from "next";

/**
 * Web app manifest, generated from this file.
 *
 * Lets Borrow Buddy be "Add to Home Screen"-able on phones and gives
 * browsers the right theme colour and icon when the site is pinned.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Borrow Buddy",
    short_name: "Borrow Buddy",
    description:
      "Borrow the things you need from people nearby, and lend the things you rarely use.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFBF5",
    theme_color: "#174B3A",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
