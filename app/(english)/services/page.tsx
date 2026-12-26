import Site, { pageInfo } from "../../site";

export const metadata = pageInfo("en", "services");

export default function Page() {
  return <Site lang="en" section="services" />;
}
