import Site, { pageInfo } from "../../site";

export const metadata = pageInfo("en", "about");

export default function Page() {
  return <Site lang="en" section="about" />;
}
