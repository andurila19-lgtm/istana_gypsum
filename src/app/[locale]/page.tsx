import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import WhyUs from "@/components/sections/why-us";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Portfolio from "@/components/sections/portfolio";
import BeforeAfterSection from "@/components/sections/before-after-section";
import Process from "@/components/sections/process";
import Testimonials from "@/components/sections/testimonials";
import FAQ from "@/components/sections/faq";
import Coverage from "@/components/sections/coverage";
import BusinessInquiry from "@/components/sections/business-inquiry";
import Partnership from "@/components/sections/partnership";
import TrustIndicators from "@/components/sections/trust-indicators";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <div className="bg-gray-950 pb-16 relative z-10">
          <Hero />
          <Stats />
        </div>
        <WhyUs />
        <About />
        <Services />
        <Portfolio />
        <BeforeAfterSection />
        <Process />
        <Testimonials />
        <FAQ />
        <Coverage />
        <Partnership />
        <BusinessInquiry />
        <TrustIndicators />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
