import TornEdge from "./TornEdge";

export default function MapSection({ t, mapEmbedSrc, mapLink }) {
  return (
    <section className="map-section">
      <div className="container">
        <h2 className="map-section__title display">{t.map.title}</h2>
        <div className="map-section__frame">
          <iframe
            title={t.map.title}
            src={mapEmbedSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <a
          className="map-section__button"
          href={mapLink || "#"}
          target="_blank"
          rel="noreferrer"
        >
          {t.map.button}
        </a>
      </div>
      <TornEdge
        fill="var(--wine-deepest)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
