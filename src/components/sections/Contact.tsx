import { PROFILE } from "../../data/profile";
import ButtonLink from "../ui/ButtonLink";
import Section from "../ui/Section";

export default function Contact() {
  return (
    <Section id="contact" className="border-t-4 border-ink bg-tangerine">
      <h2 className="display text-[clamp(44px,8.4vw,124px)] leading-[1.12]">
        Un projet en&nbsp;tête&nbsp;?
      </h2>
      <p className="my-8 max-w-[580px] text-[clamp(18px,1.5vw,21px)] font-medium text-pretty">
        Une idée, une question ou juste envie d'échanger&nbsp;: écris-moi, je
        réponds rapidement.
      </p>
      <div className="flex flex-wrap gap-4.5">
        <ButtonLink
          href={`mailto:${PROFILE.email}`}
          tone="mint"
          className="min-h-16 text-[clamp(17px,1.6vw,22px)]"
        >
          {PROFILE.email}
        </ButtonLink>
        <ButtonLink
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="min-h-16"
        >
          LinkedIn
        </ButtonLink>
        <ButtonLink
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="min-h-16"
        >
          GitHub
        </ButtonLink>
      </div>
    </Section>
  );
}
