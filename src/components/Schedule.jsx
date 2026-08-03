import TornEdge from "./TornEdge";

export default function Schedule({ t }) {
  return (
    <section className="schedule">
      <div className="container">
        <h2 className="schedule__title display">{t.schedule.title}</h2>
        <ol className="schedule__list">
          {t.schedule.items.map((item, i) => (
            <li className="schedule__item" key={i}>
              <span className="schedule__time display">{item.time}</span>
              <span className="schedule__dot" aria-hidden="true" />
              <span className="schedule__text">
                <span className="schedule__event">{item.title}</span>
                <span className="schedule__sub">{item.subtitle}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <TornEdge
        fill="var(--wine-deep)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
