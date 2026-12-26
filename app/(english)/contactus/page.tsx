import Site, { pageInfo } from "../../site";

export const metadata = pageInfo("en", "contactus");

export default function Page() {
  return <Site lang="en" section="contactus" />;
}
