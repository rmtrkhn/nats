"use client";

import { asset } from "../../lib/asset";
import { type Locale, getUi, localeHref } from "../../lib/i18n";

let scrollFrame = 0;
let detachScroll = () => {};

function smoothScrollTo(top: number, duration: number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  detachScroll();
  cancelAnimationFrame(scrollFrame);
  if (!reduce && Math.abs(top - window.scrollY) > 2) {
    const start = window.scrollY;
    const distance = top - start;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const started = performance.now();
    const stop = () => {
      cancelAnimationFrame(scrollFrame);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      detachScroll = () => {};
    };
    detachScroll = stop;
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      window.scrollTo(0, start + distance * ease(t));
      if (t < 1) scrollFrame = requestAnimationFrame(step);
      else stop();
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    scrollFrame = requestAnimationFrame(step);
  } else {
    window.scrollTo(0, top);
  }
}

function scrollToKontakt(event: React.MouseEvent<HTMLAnchorElement>) {
  const link = new URL(event.currentTarget.href, window.location.href);
  if (link.pathname !== window.location.pathname || link.hash !== "#kontakt") return;
  const target = document.getElementById("kontakt");
  if (!target) return;
  event.preventDefault();
  const nav = document.querySelector(".nav");
  const offset = nav instanceof HTMLElement ? nav.offsetHeight : 0;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
  const duration = Math.min(1400, Math.max(700, Math.abs(top - window.scrollY) * 0.5));
  smoothScrollTo(top, duration);
  history.pushState(null, "", `${link.pathname}${link.search}#kontakt`);
}

function scrollHome(event: React.MouseEvent<HTMLAnchorElement>) {
  const link = new URL(event.currentTarget.href, window.location.href);
  if (link.pathname !== window.location.pathname) return;
  event.preventDefault();
  const distance = window.scrollY;
  const duration = Math.min(1700, Math.max(900, distance * 0.62));
  smoothScrollTo(0, duration);
  history.pushState(null, "", `${link.pathname}${link.search}`);
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const home = localeHref(locale, "home");

  return (
    <header className="nav">
      <div className="page nav-inner">
        <a className="brand" href={`${home}#top`} aria-label="NATS Architects" onClick={scrollHome}>
          <img src={asset("/nats-logo.png")} alt="NATS Architects" width={823} height={392} />
        </a>
        <div className="nav-tools">
          <a className="nav-cta" href={localeHref(locale, "home", "#kontakt")} onClick={scrollToKontakt}>
            {ui.nav.kontakt}
          </a>
        </div>
      </div>
    </header>
  );
}
