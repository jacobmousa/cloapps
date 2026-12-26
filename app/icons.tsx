const icons = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
  down: "m6 9 6 6 6-6",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14M19 5 5 19",
  web: "M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM2 8h20M6 5.5h.1M9 5.5h.1M9 12l-3 2.5L9 17m6-5 3 2.5-3 2.5m-2-6-2 7",
  mobile: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 17h2M10 5h4",
  store: "M4 7h16l1.5 13q0 2-2 2h-15q-2 0-2-2ZM8 10V6a4 4 0 0 1 8 0v4",
  calendar: "M3 5h18v16H3ZM7 2v6m10-6v6M3 11h18m-13 5 3 2 5-4",
  check: "m4 12 5 5L20 6"
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" className={name} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
  </svg>;
}

export function Logo() {
  return <span className="logo" dir="ltr">
    <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
      <path fill="currentColor" d="M1 12 20 2l19 10-19 10zM1 20l5-3 14 8 14-8 5 3-19 11zM1 29l5-3 14 8 14-8 5 3-19 11z"/>
    </svg>
    CloApps
  </span>;
}
