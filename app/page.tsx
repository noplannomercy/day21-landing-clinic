import Header from "./components/Header";
import Hero from "./components/Hero";
import DirectorIntro from "./components/DirectorIntro";
import Philosophy from "./components/Philosophy";
import LocationMap from "./components/LocationMap";
import ConsultationForm from "./components/ConsultationForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DirectorIntro />
        <Philosophy />
        <LocationMap />
        <ConsultationForm />
      </main>
      <Footer />
    </>
  );
}
