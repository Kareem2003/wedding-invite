import { CornerFlourish } from "./Ornaments";
import TornEdge from "./TornEdge";

export default function Details({ t, contact }) {
  return (
    <section className="details">
      <CornerFlourish className="details__flourish details__flourish--tl" />
      <CornerFlourish className="details__flourish details__flourish--br" />
      <div className="container details__inner">
        <h2 className="details__title display">{t.details.title}</h2>
        <p className="details__intro">{t.details.contactIntro}</p>
        <p className="details__contact display">{contact.name}</p>
        <p className="details__phone" dir="ltr">
          {contact.phone}
        </p>
        <p className="details__gift">{t.details.giftNote}</p>
      </div>
      <TornEdge
        fill="var(--wine-deep)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
