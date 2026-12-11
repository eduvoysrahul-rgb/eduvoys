import Hero from "./components/Hero";
import Acadmic from "./components/Acadmic";
import Learn from "./components/Learn";
import Page from "./components/Page";

export default function Home() {
  return (
    <Page>
      <Hero />
      <Acadmic />
      <Learn />
    </Page>
  );
}
