import "@/styles/globals.css";
import { useEffect } from "react";
import Head from "next/head";
import { initSmoothScroll, initScrollReveals, initFloatingCards, initMagneticButtons } from "@/utils/animations";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const destroyLenis = initSmoothScroll();
    return () => {
      if (destroyLenis) destroyLenis();
    };
  }, []);

  useEffect(() => {
    // Re-bind batched scroll reveals, floating cards, and magnetic buttons on route changes
    const timer = setTimeout(() => {
      const cleanupReveals = initScrollReveals();
      const cleanupFloat = initFloatingCards(document);
      const cleanupMag = initMagneticButtons(document);

      return () => {
        cleanupReveals();
        cleanupFloat();
        cleanupMag();
      };
    }, 60);

    return () => clearTimeout(timer);
  }, [router.asPath]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
