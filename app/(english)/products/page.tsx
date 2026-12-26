import Site, { pageInfo } from "../../site";

export const metadata = pageInfo("en", "products");

export default function Page() {
  return <Site lang="en" section="products" />;
}
