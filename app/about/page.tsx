import About from "../components/About";
import Offer from "../components/Offer";
import Page from "../components/Page";

export const metadata = { title: "About Us | EDUVOYS" };

export default function Route() {
  return (
    <Page title="About Us">
      <About />
      <Offer />
    </Page>
  );
}
