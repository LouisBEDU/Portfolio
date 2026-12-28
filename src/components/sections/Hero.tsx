import { PROFILE } from "../../data/profile";
import ButtonLink from "../ui/ButtonLink";

const KEYS = [...`${PROFILE.firstName}${PROFILE.lastName}`.toUpperCase()];

/** Les touches s'enfoncent l'une après l'autre, comme si on tapait le nom. */
const keyDelay = (index: number) => ({
  animationDelay: `${0.15 + index * 0.1}s`,
});

export default function Hero() {
  return (
    <section
      id="accueil"
      className="border-b-4 border-ink bg-mint px-[clamp(20px,5vw,72px)] pt-[clamp(28px,4vw,56px)] pb-[clamp(40px,4.5vw,64px)]"
    >
      <div className="mx-auto flex max-w-[1296px] flex-col gap-[clamp(32px,4vw,52px)]">
        <div className="@container">
          <div className="grid grid-cols-5 gap-[3cqw] pr-[1.1cqw]">
            <h1 className="contents">
              <span className="sr-only">
                {PROFILE.firstName} {PROFILE.lastName}
              </span>
              {KEYS.map((letter, index) => (
                <span
                  key={index}
                  aria-hidden="true"
                  style={keyDelay(index)}
                  className="keycap display cursor-default bg-white pt-[1.8cqw] text-[12.5cqw] leading-none tracking-normal select-none"
                >
                  {letter}
                </span>
              ))}
            </h1>
            <a
              href="#projets"
              aria-label="Aller aux projets"
              style={keyDelay(KEYS.length)}
              className="keycap bg-tangerine"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="h-auto w-[58%]"
              >
                <path
                  d="M84 18V60H22M44 36L20 60L44 84"
                  fill="none"
                  strokeWidth="13"
                  className="stroke-ink"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[760px]">
            <p className="display mb-3.5 text-[clamp(27px,3vw,42px)] leading-[1.1]">
              Développeur full stack à&nbsp;{PROFILE.city}
            </p>
            <p className="text-[clamp(18px,1.5vw,21px)] font-medium text-pretty">
              Je construis des applications web de l'interface à la base de
              données. En CDI chez Resalib depuis octobre 2026.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-4">
            <ButtonLink href="#projets" tone="ink">
              Voir mes projets
            </ButtonLink>
            <ButtonLink href={`mailto:${PROFILE.email}`}>M'écrire</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
