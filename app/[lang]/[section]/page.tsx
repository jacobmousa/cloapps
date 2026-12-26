import Site, { pageInfo } from "../../site";
import { localizedRoute, sections } from "../../languages";

type Props = { params: Promise<{ lang: string; section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.slice(1).map(section => ({ section }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, section } = localizedRoute(await params);
  return pageInfo(lang, section);
}

export default async function Page({ params }: Props) {
  return <Site {...localizedRoute(await params)} />;
}
