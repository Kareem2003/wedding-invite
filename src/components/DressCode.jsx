import { FrameOrnament } from "./Ornaments";
import TornEdge from "./TornEdge";

export default function DressCode({ t, colors }) {
  return (
    <section className="dresscode">
      <div className="container">
        <h2 className="dresscode__title display">{t.dresscode.title}</h2>
        <p className="dresscode__body">{t.dresscode.body}</p>

        <p className="dresscode__colors-label">{t.dresscode.colorsLabel}</p>
        <div className="dresscode__swatches">
          {colors.map((c, i) => (
            <span key={i} className="dresscode__swatch" style={{ background: c }} />
          ))}
        </div>

        <div className="dresscode__pair">
          <div className="dresscode__frame-block">
            <div className="dresscode__frame">
              <FrameOrnament className="dresscode__frame-svg" />
            </div>
            <h3 className="dresscode__group-title display">{t.dresscode.men.title}</h3>
            <p className="dresscode__group-body">{t.dresscode.men.body}</p>
          </div>
          <div className="dresscode__frame-block">
            <div className="dresscode__frame">
              <FrameOrnament className="dresscode__frame-svg" />
            </div>
            <h3 className="dresscode__group-title display">{t.dresscode.women.title}</h3>
            <p className="dresscode__group-body">{t.dresscode.women.body}</p>
          </div>
        </div>
      </div>
      <TornEdge
        fill="var(--cream-soft)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
