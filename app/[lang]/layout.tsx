import "../css/globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "he" }];
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <html lang={lang} dir="rtl"><body>{children}</body></html>;
}
