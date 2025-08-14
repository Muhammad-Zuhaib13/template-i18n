// app/layout.tsx

import "@/app/globals.css";
import { locales } from "@/i18n.config";
import "@fontsource/poppins";
import { NextIntlClientProvider } from "next-intl";
import {
  getTranslations,
  unstable_setRequestLocale,
} from "next-intl/server";
import localFont from "next/font/local";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import useTextDirection from "../hooks/useTextDirection";

// Define font loaders in the module scope
const NohemiRegular = localFont({
  src: [
    {
      path: "../fonts/Nohemi-Regular-400.otf",
      weight: "400",
    },
  ],
  variable: "--font-nohemi-regular",
});

const NohemiMMedium = localFont({
  src: [
    {
      path: "../fonts/Nohemi-Medium-500.otf",
      weight: "500",
    },
  ],
  variable: "--font-nohemi-medium",
});
const NohemiSemiBold = localFont({
  src: [
    {
      path: "../fonts/Nohemi-SemiBold-600.otf",
      weight: "600",
    },
  ],
  variable: "--font-nohemi-semibold",
})

const DINAlternateBold = localFont({
  src: [
    {
      path: "../fonts/DINAlternateBold.otf",
      weight: "700",
    },
  ],
  variable: "--font-din-alternate-bold",
});

const DINAlternateMedium = localFont({
  src: [
    {
      path: "../fonts/DINAlternateMedium.otf",
      weight: "500",
    },
  ],
  variable: "--font-din-alternate-medium",
});

const DINAlternateRegular = localFont({
  src: [
    {
      path: "../fonts/DINAlternateRegular.otf",
      weight: "400",
    },
  ],
  variable: "--font-din-alternate-regular",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({
    locale,
    namespace: "Layout.metaData",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default function LocaleLayout({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  unstable_setRequestLocale(locale);
  const dir = useTextDirection();

  return (
    <html lang={locale} dir={dir}>
      <body
        className={`
    ${DINAlternateBold.variable} 
    ${DINAlternateMedium.variable} 
    ${DINAlternateRegular.variable} 
    ${NohemiRegular.variable} 
    ${NohemiMMedium.variable} 
    ${NohemiSemiBold.variable} 
    font-sans light
  `}
      >
        <NextIntlClientProvider locale={locale}>
          <Header />
          {children}
          {/* <Footer /> */}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
