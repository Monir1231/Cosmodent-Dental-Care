import PageHero from '../../components/common/PageHero.jsx';
import Doctor from '../../components/common/Doctor.jsx';
import Faq from '../../components/common/Faq.jsx';
export default function Testimonials() {
  return (<>
    <PageHero eyebrow="Patient Guidance" title="Why Patients Choose Us" sub="Why patients choose Cosmodent Dental Care, Dhanmondi." />
    <Doctor /><Faq />
  </>);
}
