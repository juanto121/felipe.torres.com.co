import Hero from "./components/Hero";
import TileGrid from "./components/TileGrid";
import ContactSection from "./components/ContactSection";
import Companies from "./components/Companies";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="page">
      <Hero />
      <TileGrid />
      <ContactSection />
      <Companies />
      <Footer />
    </div>
  );
}
