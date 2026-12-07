import { delay } from "@/components/home/motion";
import { PROOF, PROOF_LABEL } from "./content";
import { Runs } from "./runs";

/**
 * Aubrey & Brandon press row: one quiet, airy strip with nothing competing. Ours is Jean's proof
 * sentence alone. The extra room at the bottom is where Jean's arch portrait rises in from the
 * next section, so this section must never clip its overflow.
 */
export function ProofStrip() {
  return (
    <section aria-labelledby="team-proof" className="bg-sand py-[72px] lg:pb-[136px] lg:pt-24">
      <div className="container-bl text-center">
        <h2 id="team-proof" data-reveal className="eyebrow text-ink">
          {PROOF_LABEL}
        </h2>
        <p
          data-reveal
          style={delay(120)}
          className="mx-auto mt-7 max-w-[860px] font-display text-[22px] leading-[32px] text-ink md:text-[28px] md:leading-[40px]"
        >
          <Runs runs={PROOF} />
        </p>
      </div>
    </section>
  );
}
