"use client";

import { useState } from "react";
import Link from "next/link";
import { languages, Language, sections, Section, url } from "../../languages";
import { Logo, Icon } from "../../icons";
import type { en } from "../../data/en";

type Props = { lang: Language; section: Section; labels: typeof en.nav; language: string; menu: string; talk: string };

export default function Header({ lang, section, labels, language, menu, talk }: Props) {
  const [open, setOpen] = useState(false);
  const href = (page: Section) => url(lang, page);
  return (
    <header onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="wrap bar">
        <Link href={href("home")}><Logo /></Link>
        <nav id="navigation" className={open ? "open" : ""} aria-label={menu}>
          {sections.map(page => (
            <Link key={page} href={href(page)} aria-current={section === page ? "page" : undefined} onClick={() => setOpen(false)}>
              {labels[page]}
            </Link>
          ))}
        </nav>
        <label className="language">
          <Icon name="globe" />{languages[lang]}<Icon name="down" />
          <select aria-label={language} value={lang} onChange={event => {
            const next = url(event.target.value as Language, section);
            window.location.assign(next + window.location.search + window.location.hash);
          }}>
            {Object.entries(languages).map(([code, name]) => <option key={code} lang={code} value={code}>{name}</option>)}
          </select>
        </label>
        <Link className="button talk" href={href("contactus")}>{talk}<Icon name="up" /></Link>
        <button className="toggle" aria-label={menu} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
