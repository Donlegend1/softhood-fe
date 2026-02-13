import Image from "next/image";
import Banner from "../Components/Banner";
import FeaturesSection from "../Components/FeaturesSection";
import TestimonialsSection from "../Components/TestimonialsSection";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <main>
      <Banner />
      <FeaturesSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
