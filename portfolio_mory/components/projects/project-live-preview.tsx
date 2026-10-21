"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function ProjectLivePreview({ name, url }: { name: string; url: string }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const timeout = window.setTimeout(() => setLoaded(true), 2200);
    return () => window.clearTimeout(timeout);
  }, []);

  return <section className="project-live-preview" aria-label={`Aperçu en direct de ${name}`}>
    <div className="live-preview-heading"><div><p><i /> SITE EN DIRECT · APERÇU INTÉGRÉ</p><h2>{name}</h2></div><a href={url} target="_blank" rel="noreferrer">Ouvrir dans un nouvel onglet <span>↗</span></a></div>
    <div className="live-preview-frame">
      {!loaded && <div className="live-preview-loading"><motion.div animate={{ rotate: 360 }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }} /><span>Connexion au projet…</span><small>Si le site ne s’affiche pas, ouvre-le dans un nouvel onglet.</small></div>}
      <iframe src={url} title={`${name} — site en direct`} loading="lazy" allow="clipboard-write; fullscreen" referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setLoaded(true)} className={loaded ? "is-loaded" : ""} />
    </div>
  </section>;
}
