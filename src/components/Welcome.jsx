import TornEdge from "./TornEdge";

export default function Welcome({ t }) {
  return (
    <section className="welcome">
      <div className="container welcome__inner">
        <h2 className="welcome__title display">{t.welcome.title}</h2>
        {t.welcome.body.map((p, i) => (
          <p className="welcome__p" key={i}>
            {p}
          </p>
        ))}
      </div>
      <TornEdge
        fill="var(--wine-deep)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
