/** Hero-style vignette, depth, sheen, grain & ambient drift — every section surface */
export default function SectionCinematicLayers() {
  return (
    <div className="section-surface__lighting pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <div className="section-surface__ambient absolute inset-0" />
      <div className="section-surface__vignette absolute inset-0" />
      <div className="section-surface__depth-x absolute inset-0" />
      <div className="section-surface__sheen absolute inset-0" />
      <div className="section-surface__grain absolute inset-0" />
    </div>
  );
}
