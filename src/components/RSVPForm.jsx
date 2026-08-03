import { useState } from "react";
import TornEdge from "./TornEdge";

const STATUS = { IDLE: "idle", SENDING: "sending", SUCCESS: "success", ERROR: "error" };

export default function RSVPForm({ t, formEndpoint, id }) {
  const [status, setStatus] = useState(STATUS.IDLE);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(STATUS.SENDING);
    const form = e.target;
    try {
      await fetch(formEndpoint, {
        method: "POST",
        mode: "no-cors", // Crucial to prevent CORS issues when Google Apps Script redirects
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams(new FormData(form)),
      });
      setStatus(STATUS.SUCCESS);
      form.reset();
    } catch {
      setStatus(STATUS.ERROR);
    }
  }

  return (
    <section className="rsvp" id={id}>
      <div className="container rsvp__inner">
        <h2 className="rsvp__title display">{t.rsvp.title}</h2>
        <p className="rsvp__subtitle">{t.rsvp.subtitle}</p>

        {status === STATUS.SUCCESS ? (
          <p className="rsvp__success">{t.rsvp.success}</p>
        ) : (
          <form className="rsvp__form" onSubmit={handleSubmit}>
            <label className="rsvp__field">
              <span>{t.rsvp.name}</span>
              <input type="text" name="name" required />
            </label>

            <fieldset className="rsvp__field rsvp__field--radio">
              <legend>{t.rsvp.attending}</legend>
              <label className="rsvp__radio">
                <input type="radio" name="attending" value={t.rsvp.yes} defaultChecked required />
                <span>{t.rsvp.yes}</span>
              </label>
              <label className="rsvp__radio">
                <input type="radio" name="attending" value={t.rsvp.no} />
                <span>{t.rsvp.no}</span>
              </label>
            </fieldset>

            <label className="rsvp__field">
              <span>{t.rsvp.guests}</span>
              <input type="number" name="guests" min="1" max="10" defaultValue="1" />
            </label>

            <label className="rsvp__field">
              <span>{t.rsvp.message}</span>
              <textarea name="message" rows="3" />
            </label>

            <button className="rsvp__submit" type="submit" disabled={status === STATUS.SENDING}>
              {status === STATUS.SENDING ? t.rsvp.sending : t.rsvp.submit}
            </button>

            {status === STATUS.ERROR && <p className="rsvp__error">{t.rsvp.error}</p>}
          </form>
        )}
      </div>
      <TornEdge
        fill="var(--cream-soft)"
        style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: "var(--edge-h)" }}
      />
    </section>
  );
}
