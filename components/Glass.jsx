import '../app/glass.css';

/* Soft, still colour glows behind the frosted glass panels. */
export default function Glass() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient__blob ambient__blob--red" />
      <span className="ambient__blob ambient__blob--green" />
      <span className="ambient__blob ambient__blob--sand" />
    </div>
  );
}
