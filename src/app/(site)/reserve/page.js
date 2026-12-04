import ReservationForm from "@/components/ReservationForm";
export const metadata = { title: "Reserve a Table | Hunger Time" };
export default function ReservePage() {
  return (
    <section className="section pagehead"><div className="wrap two">
      <div><h2 className="title">Reserve a table</h2><p className="sub">Tell us when you are coming. We will confirm on WhatsApp.</p></div>
      <ReservationForm />
    </div></section>
  );
}
