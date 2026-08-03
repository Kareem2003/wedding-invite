import Countdown from "./Countdown";
import TornEdge from "./TornEdge";

export default function CountdownSection({ t, weddingDateISO }) {
  return (
    <section className="countdown-section">
      <div className="container">
        <h2 className="countdown-section__title display">{t.countdown.title}</h2>
        <Countdown targetISO={weddingDateISO} labels={t.countdown} />
      </div>
      <TornEdge
        fill="var(--cream-soft)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
