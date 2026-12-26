import Link from "next/link";
import Image from "next/image";
import { en } from "./data/en";
import { ar } from "./data/ar";
import { he } from "./data/he";
import { Language, Section, url } from "./languages";
import Header from "./components/Template/header";
import ContactForm from "./contactus/contactForm";
import { Icon, Logo } from "./icons";

const copy = { en, ar, he };
const services = ["web-app", "mobile-app", "ecommerce"];
const products = ["starter-website", "ecommerce", "booking-app"];
const serviceIcons = ["web", "mobile", "store"] as const;
const productIcons = ["web", "store", "calendar"] as const;

export function pageInfo(lang: Language, section: Section) {
  const t = copy[lang];
  return {
    title: section === "home" ? "CloApps | " + t.studio : t.nav[section] + " | CloApps",
    description: {home: t.intro, about: t.story[0], products: t.productsIntro, services: t.serviceIntro, contactus: t.contactIntro}[section]
  };
}

function Artwork() {
  return <div className="art">
    <Image src="/images/software.webp" width={1254} height={1254} priority alt="" />
  </div>;
}

function ContactDetails({ address }: { address: string }) {
  return <address>
    <a href="mailto:info@cloapps.com" dir="ltr">info@cloapps.com</a>
    <a href="tel:+972525759236" dir="ltr">+972 52 575 9236</a>
    {address}
  </address>;
}

export default function Site({ lang, section }: { lang: Language; section: Section }) {
  const t = copy[lang];
  const href = (page: Section) => url(lang, page);
  const { email, name, phone, message, send, sending, success, invalid, invalidEmail, error, subscribe, subscribed, interest } = t;
  const labels = { email, name, phone, message, send, sending, success, invalid, invalidEmail, error, subscribe, subscribed, interest };

  const overview = (
    <section className="wrap overview">
      <div className="section-heading">
        <div><span className="eyebrow">{t.work}</span><h2>{t.services}</h2></div>
        <Link className="more" href={href("services")}>{t.all}<Icon name="arrow" /></Link>
      </div>
      <div className="cards">
        {t.offerings.map((item, i) => (
          <Link className="card" key={item.name} href={href("services") + "#" + services[i]}>
            <span className="tile"><Icon name={serviceIcons[i]} /></span>
            <Icon name="up" />
            <h3>{item.name}</h3><p>{item.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );

  return <>
    <Header lang={lang} section={section} labels={t.nav} language={t.language} menu={t.menu} talk={t.talk} />
    <main>
      {section === "home" && <>
        <section className="hero">
          <div className="wrap split">
            <div>
              <span className="eyebrow">{t.studio}</span>
              <h1>{t.headline[0]}<br />{t.headline[1]}<br /><em>{t.headline[2]}</em></h1>
              <p>{t.intro}</p>
              <div className="actions">
                <Link className="button" href={href("services")}>{t.explore}<Icon name="arrow" /></Link>
                <Link className="button secondary" href={href("products")}>{t.view}</Link>
              </div>
            </div>
            <Artwork />
          </div>
        </section>
        {overview}
      </>}
      {section === "about" && <>
        <section className="hero">
          <div className="wrap split story">
            <div><h1>{t.about}</h1>{t.story.map(p => <p key={p}>{p}</p>)}
              <p>{t.development}</p>
              <Link className="button" href={href("contactus")}>{t.talk}<Icon name="arrow" /></Link>
            </div>
            <Artwork />
          </div>
        </section>
        {overview}
      </>}
      {section === "services" && <div className="wrap inner">
        <h1>{t.services}</h1><p>{t.serviceIntro}</p>
        <p>{t.development}</p>
        {t.offerings.map((item, i) => (
          <section className="detail" key={item.name} id={services[i]}>
            <span className="tile"><Icon name={serviceIcons[i]} /></span>
            <h2>{item.name}</h2><p>{item.text}</p>
            <div className="columns">
              <div><h3>{t.details}</h3><List items={item.build} /></div>
              <div><h3>{t.quality}</h3><List items={item.checks} /></div>
            </div>
            <Link className="more" href={href("contactus")}>{t.talk}<Icon name="arrow" /></Link>
          </section>
        ))}
      </div>}
      {section === "products" && <div className="wrap inner">
        <h1>{t.nav.products}</h1><p>{t.productsIntro}</p>
        <div className="cards">
          {t.packages.map((item, i) => (
            <section className="card" key={item.name} id={products[i]}>
              <span className="tile"><Icon name={productIcons[i]} /></span>
              <h2>{item.name}</h2><p>{item.text}</p>
              <List items={item.features} />
              <Link className="button" href={href("contactus") + "?product=" + encodeURIComponent(products[i])}>
                {t.quote}<Icon name="arrow" />
              </Link>
            </section>
          ))}
        </div>
        <h2>{t.help}</h2><p>{t.advice}</p>
        <Link className="more" href={href("contactus")}>{t.talk}<Icon name="arrow" /></Link>
      </div>}
      {section === "contactus" && <div className="wrap inner columns">
        <div><h1>{t.nav.contactus}</h1><p>{t.contactIntro}</p><ContactDetails address={t.address} /></div>
        <ContactForm labels={labels} productIds={products} products={t.packages.map(p => p.name)} />
      </div>}
    </main>
    <footer>
      <div className="wrap footer-grid">
        <div><Link href={href("home")}><Logo /></Link><ContactDetails address={t.address} /></div>
        <div><h3>{t.nav.products}</h3>
          {t.packages.map((p, i) => <Link key={p.name} href={href("products") + "#" + products[i]}>{p.name}</Link>)}
        </div>
        <div><h3>{t.nav.services}</h3>
          {t.offerings.map((s, i) => <Link key={s.name} href={href("services") + "#" + services[i]}>{s.name}</Link>)}
          <Link href={href("contactus")}>{t.nav.contactus}</Link>
        </div>
        <div><h3>{t.news}</h3><ContactForm labels={labels} newsletter /></div>
      </div>
      <div className="wrap copyright" dir="ltr">© {new Date().getFullYear()} CloApps</div>
    </footer>
  </>;
}

function List({ items }: { items: string[] }) {
  return <ul>{items.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>;
}
