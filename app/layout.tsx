import NewTabLinks from "./components/NewTabLinks";
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import { telHref, whatsappHref } from "./lib/contact";
import { SITE_URL } from "./lib/site";
import { getAllServices, getAllSolutions, getLocations, getNavigation, getSiteSettings, type SiteSettings } from "./lib/cms/content";
import { JsonLd } from "./lib/cms/seo";
import { organizationSchema, websiteSchema } from "./lib/cms/schema";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: s.defaultTitle,
    description: s.defaultDescription,
    applicationName: s.name,
    // "Add to Home Screen" opens full screen like an app.
    appleWebApp: { capable: true, title: s.name, statusBarStyle: "default" },
    formatDetection: { telephone: false },
    verification: {
      google: s.verification.google || undefined,
      other: s.verification.bing ? { "msvalidate.01": s.verification.bing } : undefined,
    },
  };
}

/** Featured items first, then by the admin's sort order. */
function footerLinks(items: { title: string; slug: string; featured?: boolean }[], count = 6) {
  return [...items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, count);
}

async function SiteNavigation({ settings }: { settings: SiteSettings }) {
  return (
    <Navbar
      nav={await getNavigation()}
      logo={settings.logo}
      contact={{
        tel: telHref(settings.contact.phone),
        whatsapp: whatsappHref(settings.contact.whatsapp, "Hi TheWebHero, I would like to discuss a project."),
        email: settings.contact.email,
      }}
    />
  );
}

async function SiteFooter({ settings }: { settings: SiteSettings }) {
  const [services, solutions, cities, countries] = await Promise.all([
    getAllServices(),
    getAllSolutions(),
    getLocations("city"),
    getLocations("country"),
  ]);

  return <Footer settings={settings} services={footerLinks(services)} solutions={footerLinks(solutions)} cities={cities} countries={countries} />;
}

// Only well-formed IDs are ever written into a script tag.
const GA_ID = /^G-[A-Z0-9]{4,20}$/;
const GTM_ID = /^GTM-[A-Z0-9]{4,12}$/;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const ga = settings.analytics.gaMeasurementId && GA_ID.test(settings.analytics.gaMeasurementId) ? settings.analytics.gaMeasurementId : null;
  const gtm = settings.analytics.gtmId && GTM_ID.test(settings.analytics.gtmId) ? settings.analytics.gtmId : null;

  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* Bottom padding keeps content clear of the phone tab bar. */}
      <body suppressHydrationWarning className="min-h-full flex flex-col font-sans pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <NewTabLinks />
        <JsonLd data={organizationSchema(settings)} />
        <JsonLd data={websiteSchema(settings)} />
        <Topbar settings={settings} />
        <Suspense fallback={
          <div role="status" className="sticky top-0 z-50 border-b border-gray-100 bg-white px-4 pt-[env(safe-area-inset-top)] sm:px-6 lg:px-20">
            <span className="sr-only">Loading navigation</span>
            <div aria-hidden="true" className="flex h-14 items-center lg:h-16">
              <div className="h-8 w-44 rounded-lg bg-slate-100 motion-safe:animate-pulse" />
            </div>
          </div>
        }>
          <SiteNavigation settings={settings} />
        </Suspense>
        {/* Each page renders its own <main>; nesting a second one confuses screen readers. */}
        <div className="flex-grow">
          {children}
        </div>
        <Suspense><SiteFooter settings={settings} /></Suspense>
        <FloatingContact
          whatsapp={whatsappHref(settings.contact.whatsapp, "Hi TheWebHero, I would like to discuss a project.")}
          phone={telHref(settings.contact.phone)}
          social={settings.social}
        />

        {gtm && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
          </Script>
        )}
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
