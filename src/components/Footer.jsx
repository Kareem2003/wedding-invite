import { WaxSeal } from "./Ornaments";

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <WaxSeal className="footer__seal" />
      <p className="footer__text display">{t.footer.seal}</p>
      <p className="footer__credit">{t.footer.credit}</p>
    </footer>
  );
}
