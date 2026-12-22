import PageHero from "../../components/common/PageHero.jsx";
import BookingForm from "../../components/forms/BookingForm.jsx";
export default function Appointment() {
  return (
    <>
      {/* <PageHero
        eyebrow="Appointment"
        title="Book Your Serial"
        sub="Fill in the form — it opens WhatsApp with your appointment details ready to review and send."
      /> */}
      <BookingForm />
    </>
  );
}
