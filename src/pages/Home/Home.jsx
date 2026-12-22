import Hero from "../../components/common/Hero.jsx";
import Services from "../../components/common/Services.jsx";
import About from "../../components/common/About.jsx";
import BookingForm from "../../components/forms/BookingForm.jsx";
import Doctor from "../../components/common/Doctor.jsx";
import Gallery, { PainBanner } from "../../components/common/Gallery.jsx";
import Videos from "../../components/common/Videos.jsx";
import Faq from "../../components/common/Faq.jsx";
import Tips from "../../components/common/Tips.jsx";
import MapSection from "../../components/common/MapSection.jsx";
export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <PainBanner />
      <About />
      <BookingForm />
      <Doctor />
      <Gallery />
      <Videos />
      <Faq />
      <Tips />
      <MapSection />
    </>
  );
}
