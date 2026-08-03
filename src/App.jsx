import { useEffect, useState } from "react";
import { siteConfig } from "./siteConfig";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import CountdownSection from "./components/CountdownSection";
import Schedule from "./components/Schedule";
import DressCode from "./components/DressCode";
import Details from "./components/Details";
import RSVPForm from "./components/RSVPForm";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import LangToggle from "./components/LangToggle";

export default function App() {
  const [lang, setLang] = useState("ar");
  const t = siteConfig.content[lang];

  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.body.dir = t.dir;
  }, [t]);

  return (
    <div className="page">
      <LangToggle label={t.toggleLabel} onClick={() => setLang(lang === "ar" ? "en" : "ar")} />

      <Hero t={t} />
      <Welcome t={t} />
      <CountdownSection t={t} weddingDateISO={siteConfig.weddingDateISO} />
      <Schedule t={t} />
      <DressCode t={t} colors={siteConfig.dressColors} />
      <Details t={t} contact={siteConfig.contact} />
      <RSVPForm t={t} formEndpoint={siteConfig.formEndpoint} id="rsvp" />
      <MapSection t={t} mapEmbedSrc={siteConfig.mapEmbedSrc} mapLink={siteConfig.mapLink} />
      <Footer t={t} />
    </div>
  );
}
