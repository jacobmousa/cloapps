import Site, { pageInfo } from "../site";
import { localizedRoute } from "../languages";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = localizedRoute(await params);
  return pageInfo(lang, "home");
}

export default async function Page({ params }: Props) {
  return <Site {...localizedRoute(await params)} />;
}
