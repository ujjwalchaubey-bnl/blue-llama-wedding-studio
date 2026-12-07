import { delay } from "./motion";

/**
 * Letter to the couple: text only, one narrow centred column on ivory — short gold line, label,
 * statement, the letter and the sign-off. No photos; the words carry the section.
 */
export function Letter() {
  return (
    <section aria-labelledby="letter-title" className="section-pad flex min-h-svh items-center bg-ivory">
      <div className="container-bl">
        <div className="mx-auto max-w-[680px] text-center">
          <span data-reveal="line" className="divider-gold" aria-hidden="true" />
          <p data-reveal="slow" className="eyebrow mt-10 text-ink">
            A Letter to the Couple
          </p>
          <h2 id="letter-title" data-reveal="slow" style={delay(120)} className="type-h2 mt-8 text-balance">
            A wedding isn&rsquo;t a production. It&rsquo;s your people, your traditions,{" "}
            <span className="em-blue">your day.</span>
          </h2>
          <p data-reveal="slow" style={delay(240)} className="type-body mt-10">
            Somewhere in your mind there&rsquo;s already a version of this day. The light just before
            sunset. A song that makes your family cry. Everyone you love in one room, finally. Tell us
            about it. We&rsquo;ll build it with you, and we&rsquo;ll be in the room when it happens.
          </p>
          <p data-reveal="slow" style={delay(360)} className="mt-10 font-display text-[22px] italic leading-[30px] text-ink">
            — Jean &amp; the Blue Llama team
          </p>
        </div>
      </div>
    </section>
  );
}
