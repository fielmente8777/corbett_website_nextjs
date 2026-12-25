import type { Metadata } from "next";
import { Aboreto, Montserrat } from "next/font/google";
import "./globals.css";
import "./styles.scss";
import { WebProvider } from "@/context-api/WebContext";
import { Footer } from "@/components/footers";
import NavBar from "@/components/navbar/NavBar";
import Script from "next/script";
import Call from "@/components/ContactButton/Call";
import Whatsapp from "@/components/ContactButton/WhatsApp";
import { contacts } from "@/utils/constant";
import { isNewYearSeason } from "@/utils/season";
import NewYearBar from "@/components/newYear/NewYearBar";

const aboreto = Aboreto({
  variable: "--font-aboreto",
  weight: "400",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Corbett The Grand",
  description: "Corbett The Grand",
};

// re-check every hour so the New Year content comes off by itself after 1 January 2027
export const revalidate = 3600;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${aboreto.variable} ${montserrat.variable} scroll-smooth antialiased`}
      suppressHydrationWarning={true}
    >
      <head>
        <Script
          id="google-gtag-js"
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-N9SG9JCZ0C"
        ></Script>
        <Script id="google-tag-manager-script" strategy="lazyOnload">
          {` window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-N9SG9JCZ0C');`}
        </Script>

        {/* <!-- Google Tag Manager --> */}
        <Script
          id="google-tag-manager"
          // was lazyOnload: on slow phones people tapped Call/WhatsApp before tracking had loaded
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KM848WKK');
          `,
          }}
        />
        {/* <!-- End Google Tag Manager - - > */}
      </head>
      <body>
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KM848WKK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) - - >  */}
        <WebProvider>
          {isNewYearSeason() && <NewYearBar />}
          <NavBar />
          {children}

          <Footer />
          <Call callNumber={contacts.phone[0]} />
          <Whatsapp />
        </WebProvider>
        {/* <!-- Eazbot Script (Next.js) --> */}
        <Script id="chatbot-config" strategy="lazyOnload">
          {`
          window.eazbotConfig = {
            ndid: "a012ef6d-452e-4512-a3f1-ceb87f356bba",
            hid: "26723586",
          };
        `}
        </Script>
        <Script
          src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
          strategy="lazyOnload"
        />
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn7uj90gz");`}
        </Script>
      </body>
    </html>
  );
}
