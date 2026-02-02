import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import About from "@/components/About";
import Blueprint from "@/components/Blueprint";
import EventOS from "@/components/EventOS";
import Roadmap from "@/components/Roadmap";
import Governance from "@/components/Governance";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navigation />
      <Hero />
      <Vision />
      <About />
      <Blueprint />
      <EventOS />
      <Roadmap />
      <Governance />
      <Contact />
      <Footer />
    </main>
  );
}
