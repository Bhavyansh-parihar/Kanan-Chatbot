import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import SuccessStories from "@/components/sections/SuccessStories";
import FAQ from "@/components/sections/FAQ";
import ConsultationForm from "@/components/sections/ConsultationForm";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <SuccessStories />
      <FAQ />
      <ConsultationForm />
      <Footer />
    </main>
  );
}
