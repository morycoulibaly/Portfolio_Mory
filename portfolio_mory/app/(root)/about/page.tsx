import { Metadata } from "next";
import { StoryTimeline } from "@/components/about/story-timeline";
import { pagesConfig } from "@/config/pages";

export const metadata: Metadata = {
  title: `${pagesConfig.about.metadata.title} | Portfolio Mory Coulibaly`,
  description: pagesConfig.about.metadata.description,
};

export default function AboutPage() {
  return <main className="about-page" id="top">
    <header className="route-intro"><p className="section-index">LE PARCOURS · DEPUIS LE BAC</p><h1>Chaque étape<br /><em>dessine la suite.</em></h1><p>De la curiosité aux premières applications : l’histoire d’un développeur qui apprend en construisant.</p><a href="#story" className="route-scroll-link">Suivre le fil <span>↓</span></a></header>
    <div id="story"><StoryTimeline /></div>
    <section className="about-outro"><p className="section-index">ET MAINTENANT ?</p><h2>La suite s’écrit<br /><a href="/contact"><em>à plusieurs.</em> ↗</a></h2><p>Je suis à la recherche d’un stage ou d’une équipe avec qui construire des produits utiles.</p></section>
  </main>;
}
