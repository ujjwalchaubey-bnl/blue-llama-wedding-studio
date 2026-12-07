import { PHOTOS } from "@/components/home/photos";
import { PATHS } from "@/components/home/site-links";
import { CONFERENCES, PARTIES, VIRTUAL } from "./content";
import { ServiceBlock } from "./service-block";

/** The three services, one family: the same block three times, photo always on the left. */
export function Services() {
  return (
    <>
      <ServiceBlock
        first
        id="cs-conferences"
        heading={CONFERENCES.heading}
        text={CONFERENCES.text}
        photo={PHOTOS.corporateConference}
        photoLabel="Conferences — audience at a presentation — square"
      />
      <ServiceBlock
        id="cs-parties"
        heading={PARTIES.heading}
        text={PARTIES.text}
        photo={PHOTOS.corporateKayaks}
        photoLabel="Parties — team celebrating outdoors — square"
        position="50% 60%"
      />
      <ServiceBlock
        last
        id="cs-virtual"
        label={VIRTUAL.label}
        heading={VIRTUAL.heading}
        text={VIRTUAL.text}
        photo={PHOTOS.corporateVirtual}
        photoLabel="Virtual events — virtual meeting on a laptop — square"
        position="38% 50%"
        after={
          <a href={PATHS.corporateParties} className="link-rule-gold text-ink">
            See the events we&rsquo;ve planned →
          </a>
        }
      />
    </>
  );
}
