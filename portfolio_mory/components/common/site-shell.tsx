"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["Accueil", "/"], ["Projets", "/projects"], ["Parcours", "/experience"],
  ["Compétences", "/skills"], ["À propos", "/about"], ["Contact", "/contact"],
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const reducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => { setMenuOpen(false); }, [path]);
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), reducedMotion ? 0 : 520);
    return () => window.clearTimeout(timer);
  }, [loading, path, reducedMotion]);

  const navigate = () => {
    if (!reducedMotion) setLoading(true);
  };

  const handleInternalNavigation = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin === window.location.origin && destination.pathname !== path && !reducedMotion) setLoading(true);
  };

  return <div className="site-shell" data-theme={theme} id="top">
    <div className="site-grain" aria-hidden="true" />
    <header className="site-header">
      <Link href="/" className="site-brand" onClick={navigate} aria-label="Mory Coulibaly, accueil"><span>MC</span><small>FULL-STACK<br />DEVELOPER</small></Link>
      <button className={`site-menu-toggle ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}><span /><span /></button>
      <nav className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Navigation principale">
        {links.map(([label, href], index) => <Link key={href} href={href} onClick={navigate} className={path === href || (href !== "/" && path.startsWith(`${href}/`)) ? "is-current" : ""}><span>0{index + 1}</span>{label}</Link>)}
      </nav>
      <button
        className="theme-toggle"
        type="button"
        onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        aria-label={theme === "dark" ? "Passer au mode clair" : "Passer au mode sombre"}
        aria-pressed={theme === "light"}
        title={theme === "dark" ? "Passer au mode clair" : "Passer au mode sombre"}
      >
        <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
        <span>{theme === "dark" ? "Mode clair" : "Mode sombre"}</span>
      </button>
      <a className="site-availability" href="mailto:mory.coulibaly@epitech.eu"><i /> Disponible pour un stage</a>
    </header>
    <AnimatePresence>
      {loading && <motion.div className="page-loader" initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} exit={{ scaleY: 0 }} transition={{ duration: .42, ease: [.76, 0, .24, 1] }}><span>MC</span><i /></motion.div>}
    </AnimatePresence>
    <motion.div key={path} className="route-content" onClick={handleInternalNavigation} initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.div>
    <footer className="site-footer"><span>© Mory Coulibaly · 2026</span><span>Conçu et développé à Abidjan</span><a href="#top">Retour en haut ↑</a></footer>
  </div>;
}
