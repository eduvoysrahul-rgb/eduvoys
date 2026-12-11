import Acadmic from "../components/Acadmic";
import ContactUs from "../components/ContactUs";
import Page from "../components/Page";

export const metadata = { title: "Admission | EDUVOYS" };

export default function Route() {
  return (
    <Page title="Admission">
      <Acadmic />
      <ContactUs />
    </Page>
  );
}
