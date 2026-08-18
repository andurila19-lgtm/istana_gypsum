import { Manrope } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  const baseUrl = "https://istanagypsum.com";

  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords").split(", "),
    alternates: {
      canonical: `${baseUrl}/`,
      languages: {
        id: `${baseUrl}/`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "website",
      locale: "id_ID",
      siteName: "Istana Gypsum",
      url: `${baseUrl}/`,
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate that the incoming locale is supported
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Load message catalogue
  const messages = await getMessages();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": "https://istanagypsum.com/#localbusiness",
        "name": "Istana Gypsum",
        "url": "https://istanagypsum.com",
        "logo": "https://istanagypsum.com/logo.jpg",
        "image": "https://istanagypsum.com/logo.jpg",
        "description": "Jasa pemasangan plafon gypsum, plafon PVC, partisi dinding gypsum, ornamen GRC, dan renovasi interior profesional bergaransi di Madiun, Ponorogo, Magetan, Ngawi, Nganjuk, Kediri.",
        "telephone": "+6281234567890",
        "email": "hello@istanagypsum.com",
        "priceRange": "Rp 85.000 - Rp 250.000 / m²",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Raya Ponorogo - Madiun",
          "addressLocality": "Ponorogo",
          "addressRegion": "Jawa Timur",
          "postalCode": "63411",
          "addressCountry": "ID"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -7.864698,
          "longitude": 111.458925
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "08:00",
            "closes": "17:00"
          }
        ],
        "areaServed": [
          { "@type": "City", "name": "Madiun" },
          { "@type": "City", "name": "Ponorogo" },
          { "@type": "City", "name": "Magetan" },
          { "@type": "City", "name": "Ngawi" },
          { "@type": "City", "name": "Nganjuk" },
          { "@type": "City", "name": "Kediri" }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "128",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@type": "Service",
        "serviceType": "Pemasangan Plafon Gypsum & PVC",
        "provider": {
          "@id": "https://istanagypsum.com/#localbusiness"
        },
        "areaServed": {
          "@type": "State",
          "name": "Jawa Timur"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Layanan Interior Istana Gypsum",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Pemasangan Plafon Gypsum Jayaboard/Elephant"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Pemasangan Plafon PVC Minimalis & Motif Kayu"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Pembuatan Partisi Gypsum 2 Sisi"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Pemasangan Ornamen List Profil & GRC Board"
              }
            }
          ]
        }
      }
    ]
  };

  return (
    <html lang={locale} className={`${manrope.variable} overflow-x-hidden max-w-[100vw] w-full`} data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/logo.jpg" type="image/jpeg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden max-w-[100vw] w-full relative">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
