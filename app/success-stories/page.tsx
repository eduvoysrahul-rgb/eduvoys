import SucessStories from "../components/SucessStories";
import Alumni from "../components/Alumni";
import Page from "../components/Page";

export const metadata = { title: "Success Stories | EDUVOYS" };

export default function Route() {
  return (
    <Page title="Success Stories">
      <SucessStories />
      <Alumni />
    </Page>
  );
}
