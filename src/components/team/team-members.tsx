import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PENDING, TEAM_LABEL } from "./content";

/**
 * Emily Dumont "Signature Planning Services" block: a small label above the team. Jean's live
 * site names nobody, so the section shows her real team photograph. When she sends names, each
 * person becomes one identical column under it (italic serif name, role, one short paragraph),
 * divided by thin vertical rules — added in content.ts, never given a layout of their own.
 */
export function TeamMembers() {
  return (
    <section aria-labelledby="team-members" className="bg-paper py-[72px] lg:py-20">
      <div className="container-bl">
        <h2 id="team-members" data-reveal className="eyebrow text-center text-ink">
          {TEAM_LABEL}
        </h2>
        <Placeholder
          label="The Blue Llama Events team — group photo"
          photo={PHOTOS.teamGroup}
          position="50% 30%"
          ratio="3 / 2"
          className="mx-auto mt-10 w-full max-w-[900px]"
        />
        {PENDING.members.length > 0 && (
          <ul className="mx-auto mt-12 grid max-w-[1080px] gap-10 md:grid-flow-col md:auto-cols-fr md:gap-0">
            {PENDING.members.map((m, i) => (
              <li
                key={m.id}
                data-reveal
                data-testid="team-member"
                style={delay(i * 100)}
                className="flex flex-col items-center px-6 text-center md:border-l md:border-ink/25 md:px-10 md:first:border-l-0"
              >
                <p className="font-display text-[28px] italic leading-[36px] text-ink">{m.name}</p>
                <p className="eyebrow mt-3 text-ink">{m.role}</p>
                <p className="type-body mt-4 w-full max-w-[280px]">{m.bio}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
