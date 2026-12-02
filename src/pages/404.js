import Link from "next/link";
import Layout from "@/components/layout/Layout";
import { Home, Building2 } from "lucide-react";

export default function Custom404() {
  return (
    <Layout
      title="Page Not Found"
      description="The requested page could not be found on Sky Work Construction."
      noindex
      transparentHeader
    >
      <section className="pt-36 pb-24 bg-navy text-white min-h-[75vh] flex items-center justify-center">
        <div className="container-arch max-w-xl text-center space-y-6">
          <div className="font-display text-6xl sm:text-7xl font-semibold text-gold">
            404
          </div>
          <h1 className="font-display font-semibold text-white">Page Not Found</h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            The page you are looking for may have moved. Return to our homepage or browse our residential developments in Bhubaneswar.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="btn-gold-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-pill text-sm font-bold"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/25 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-pill text-sm transition-colors"
            >
              <Building2 className="w-4 h-4 text-gold" />
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
