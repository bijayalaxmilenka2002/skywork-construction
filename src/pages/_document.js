import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0F2A43" />
        <link rel="icon" href="/images/logo/logo-sm.png" />
        <link rel="apple-touch-icon" href="/images/logo/logo-sm.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="antialiased bg-sand text-ink">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
