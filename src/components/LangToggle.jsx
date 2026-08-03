export default function LangToggle({ label, onClick }) {
  return (
    <button className="lang-toggle" onClick={onClick} type="button">
      {label}
    </button>
  );
}
