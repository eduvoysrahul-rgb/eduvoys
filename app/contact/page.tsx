import ContactUs from "../components/ContactUs";
import Page from "../components/Page";

export const metadata = { title: "Contact Us | EDUVOYS" };

export default function Route() {
  const card = "rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-600";
  return (
    <Page title="Contact Us">
      <div className="mx-auto grid max-w-3xl gap-4 px-4 pt-10 sm:grid-cols-2">
        <a href="tel:8452021699" className={card}><b className="block text-blue-700">Call us</b>8452021699</a>
        <a href="mailto:support@eduvoys.com" className={card}><b className="block text-blue-700">Email us</b>support@eduvoys.com</a>
      </div>
      <ContactUs />
    </Page>
  );
}
