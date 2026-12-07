import { CULTURES } from "./content";

export function Cultures() {
  return (
    <section data-testid="indy-s4" className="indy-cultures bg-ivory">
      <div className="container-bl text-center">
        <h2 className="eyebrow">Cultures we plan</h2>
        <ul className="indy-culture-list mt-7" aria-label="Cultures we plan">
          {CULTURES.map((culture) => (
            <li key={culture}>{culture}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
