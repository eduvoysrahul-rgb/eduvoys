import FAQ from "../components/FAQ";
import Page from "../components/Page";

export const metadata = { title: "Frequently Asked Questions | EDUVOYS" };

export default function Route() {
  return (
    <Page title="Frequently Asked Questions">
      <FAQ />
    </Page>
  );
}
