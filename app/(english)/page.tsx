import Site, { pageInfo } from "../site";

export const metadata = pageInfo("en", "home");

export default function Page() {
  return <Site lang="en" section="home" />;
}
