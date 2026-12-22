import PageHero from "../../components/common/PageHero.jsx";
import Doctor from "../../components/common/Doctor.jsx";
export default function Doctors() {
  return (
    <>
      <PageHero
        eyebrow="Our Doctors"
        title="Meet Our Doctor Team"
        sub="Tap any doctor card to see their full details."
      />
      <Doctor />
    </>
  );
}
