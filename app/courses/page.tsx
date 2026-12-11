import Courses from "../components/Courses";
import Solutions from "../components/Solutions";
import Page from "../components/Page";

export const metadata = { title: "Courses | EDUVOYS" };

export default function Route() {
  return (
    <Page title="Courses">
      <Courses />
      <Solutions />
    </Page>
  );
}
