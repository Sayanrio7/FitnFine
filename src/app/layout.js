import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: {
    default: "FitNFine | Fitness Products & Gym Equipment Online India",
    template: "%s | FitNFine",
  },

  description:
    "Buy gym equipment, fitness accessories, supplements, yoga mats, punching bags, and shaker bottles online in India. FitNFine offers high-quality products for home workouts.",

  keywords: [
    "fitness products online India",
    "gym equipment India",
    "home workout equipment",
    "fitness accessories online India",
    "gym supplements India",
    "whey protein India",
    "protein powder online",
    "creatine monohydrate India",
    "yoga mat online India",
    "gym mat India",
    "punching bag India",
    "boxing equipment India",
    "gym shaker bottle India",
    "protein shaker bottle India",
    "home gym setup India",
    "best gym equipment for home",
    "affordable fitness products India",
    "buy supplements online India",
    "fitness store India",
    "FitNFine",
    "FitNFine fitness store",
  ],

  metadataBase: new URL("https://fitnfine.apdux.online"),

  alternates: {
    canonical: "https://fitnfine.apdux.online",
  },

  openGraph: {
    title: "FitNFine | Fitness Store Online India",
    description:
      "Shop gym equipment, supplements, yoga mats, punching bags, shaker bottles, and fitness accessories online at FitNFine.",
    url: "https://fitnfine.apdux.online",
    siteName: "FitNFine",
    images: [
      {
        url: "/images/og-banner.png",
        width: 1200,
        height: 630,
        alt: "FitNFine Fitness Store",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "FitNFine | Fitness Store Online India",
    description:
      "Shop gym equipment, supplements, and fitness accessories online at FitNFine.",
    images: ["/images/og-banner.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
