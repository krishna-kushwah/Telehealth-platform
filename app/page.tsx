import Image from "next/image";
import Header from "./components/Header/page";
import Hero from "./components/Hero/page";
import Overview from "./components/Overview/page";
import HowItWorks from "./components/How It Works/page";
import Features from "./components/Features/page";
import Benefits from "./components/Benefits/page";
import CTA from "./components/Call To Action/page";
import Footer from "./components/Footer/page";
import Stats from "./components/Stats/page";
import AdvancedFeatures from "./components/AdvancedFeatures/page";
import Testimonials from "./components/Testimonials/page";
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Overview />
      <Stats />
      <Features />
      <HowItWorks />
      <AdvancedFeatures />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
