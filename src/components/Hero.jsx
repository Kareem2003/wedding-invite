import { ArchOrnament, RoseSprig } from "./Ornaments";
import TornEdge from "./TornEdge";

export default function Hero({ t }) {
  return (
    <section className="hero">
      <div className="hero__arch">
        <ArchOrnament className="hero__arch-svg" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">{t.hero.eyebrow}</p>
        <p className="hero__date display">{t.hero.dateLabel}</p>
        <h1 className="hero__names display">{t.hero.names}</h1>
      </div>

      <RoseSprig className="hero__roses" />

      <TornEdge fill="var(--cream-soft)" style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }} />
    </section>
  );
}
