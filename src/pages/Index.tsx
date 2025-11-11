import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Fixtures from "@/components/Fixtures";
import Announcements from "@/components/Announcements";
import Gallery from "@/components/Gallery";
import Sponsors from "@/components/Sponsors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Fixtures />
      <Announcements />
      <Gallery />
      <Sponsors />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
