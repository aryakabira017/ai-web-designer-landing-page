export default function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Arya AI Web Studio home"
      className={`brand-mark ${light ? "brand-mark-light" : ""}`}
    >
      <span className="brand-symbol" aria-hidden="true">
        A<span />
      </span>
      <span className="brand-wordmark">
        <strong>ARYA</strong>
        <small>AI WEB STUDIO</small>
      </span>
    </a>
  );
}
