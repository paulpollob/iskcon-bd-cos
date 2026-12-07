import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import MinistryPortals from "@/components/MinistryPortals";
import TempleDirectory from "@/components/TempleDirectory";
import Publications from "@/components/Publications";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";

// The public home page. Logged-in users never reach it:
// src/proxy.js sends them to their own dashboard first.
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <MinistryPortals />
        <TempleDirectory />
        <Publications />
      </main>
      <Footer />
      <LoginModal />
    </>
  );
}
