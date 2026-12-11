import Page from "../components/Page";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Page>{children}</Page>;
}
