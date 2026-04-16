import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Products from "@/components/Products";
import Industries from "@/components/Industries";
import SelectionHelp from "@/components/SelectionHelp";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Products />
      <Industries />
      <SelectionHelp />
      <WhyUs />
      <Process />
      <Cases />
      <FinalCTA />
      <Footer />
    </main>
  );
}
