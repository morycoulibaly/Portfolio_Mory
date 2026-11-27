"use client";

import { motion } from "framer-motion";

const scenes: Record<string, { label: string; title: string; tags: string[]; type: string }> = {
  aurea: { label: "Collection Hiver 2026", title: "La matière\nprend vie.", tags: ["Montres", "Bagues", "Chaînes"], type: "orbit" },
  cotappli: { label: "Paiements & suivi", title: "Chaque contribution,\nà sa place.", tags: ["Collectes", "Membres", "Temps réel"], type: "collection" },
  dashboard: { label: "Widgets météo", title: "La météo\nde vos villes.", tags: ["Widgets", "Météo", "Personnalisable"], type: "weather" },
  "post-it": { label: "Notes synchronisées", title: "Les idées\nprennent forme.", tags: ["Créer", "Organiser", "Partager"], type: "notes" },
  showtime: { label: "Réservation", title: "La bonne place,\nen un instant.", tags: ["Événements", "Places", "Réservation"], type: "seats" },
};

export function ProjectMotionStage({ id, name, stack }: { id: string; name: string; stack: string[] }) {
  const scene = scenes[id] ?? { label: "Expérience produit", title: `${name}\nconçu pour agir.`, tags: stack.slice(0, 3), type: "orbit" };
  return <section className={`project-motion-stage stage-${scene.type}`} aria-label={`Aperçu animé de ${name}`}>
    <div className="stage-copy"><p>{scene.label}</p><h2>{scene.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2><div className="stage-tech">{stack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div></div>
    <div className="stage-art" aria-hidden="true">
      {scene.type === "notes" ? <>{["Une idée", "À faire", "Lancement"].map((note, i) => <motion.div className={`float-note note-${i}`} key={note} animate={{ y: [0, -12, 0], rotate: [i * 3 - 4, i * 3 + 2, i * 3 - 4] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}><i />{note}<small>Synchronisé</small></motion.div>)}</> : null}
      {scene.type === "chart" ? <><div className="chart-grid" />{[36, 56, 43, 75, 61, 94, 72, 100].map((height, i) => <motion.i key={i} className="chart-bar" initial={{ height: 0 }} whileInView={{ height: `${height}%` }} viewport={{ once: true }} transition={{ delay: i * .08, duration: .7, ease: [.2,.8,.2,1] }} />)}<div className="chart-total"><small>Revenus</small><b>+24.8%</b></div></> : null}
      {scene.type === "feed" ? <>{[0,1,2].map((item) => <motion.div key={item} className={`feed-card feed-${item}`} animate={{ x: [0, item % 2 ? -8 : 8, 0] }} transition={{ duration: 5 + item, repeat: Infinity, ease: "easeInOut" }}><i /><b /><span /><span /></motion.div>)}</> : null}
      {scene.type === "poster" ? <><motion.div className="poster-disc" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} /><div className="poster-card"><span>NOW SHOWING</span><b>THE<br />NEXT<br />STORY</b></div></> : null}
      {scene.type === "seats" ? <div className="seat-grid">{Array.from({ length: 36 }, (_, i) => <motion.i key={i} animate={i === 14 || i === 21 ? { scale: [1, 1.2, 1] } : { opacity: [.38, .8, .38] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * .035 }} />)}</div> : null}
      {scene.type === "auth" ? <><motion.div className="auth-orbit" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} /><motion.div className="auth-window" initial={{ opacity: 0, y: 18, rotateY: 12 }} whileInView={{ opacity: 1, y: 0, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}><span className="auth-window-title">CRÉER UN COMPTE</span><i /><i /><i /><i /><b>S’inscrire <span>↗</span></b><small>Déjà un compte ? Se connecter</small></motion.div></> : null}
      {scene.type === "weather" ? <div className="weather-dashboard"><div className="weather-toolbar"><span>MES WIDGETS <b>03</b></span><i>+ Ajouter</i></div>{[["Jérusalem", "20°", "☀"], ["Bondoukou", "33°", "☀"], ["Man", "28°", "☁"]].map(([city, temp, icon], i) => <motion.div key={city} className={`weather-card weather-card-${i}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .14, duration: .55 }}><span>{city}<small>MÉTÉO ACTUELLE</small></span><b>{icon} {temp}<small>C</small></b></motion.div>)}</div> : null}
      {scene.type === "collection" ? <><motion.div className="collection-ring" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} /><div className="collection-progress"><span>64%</span><small>OBJECTIF ATTEINT</small></div><div className="collection-stats"><b>320 000 <small>/ 500 000 XOF</small></b>{["Fatou D. · À jour", "Awa K. · En attente"].map((member, i) => <motion.span key={member} animate={{ x: [0, i ? 5 : -5, 0] }} transition={{ duration: 5 + i, repeat: Infinity }}>{member}</motion.span>)}</div></> : null}
      {scene.type === "orbit" ? <><motion.div className="orbit-ring ring-one" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} /><motion.div className="orbit-ring ring-two" animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} /><motion.div className="orbit-core" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4, repeat: Infinity }} /><div className="orbit-label">LIVE<br />SYSTEM</div></> : null}
    </div>
    <div className="stage-function-tags">{scene.tags.map((tag, i) => <span key={tag} style={{ transitionDelay: `${i * 70}ms` }}>{tag}</span>)}</div>
  </section>;
}
