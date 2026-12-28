import Section from "../ui/Section";

export default function About() {
  return (
    <Section aria-label="À propos" className="bg-ink text-white">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
        <p className="display text-[clamp(30px,4.1vw,58px)] leading-[1.12] lg:flex-1">
          J'ai commencé à coder à{" "}
          <span className="bg-mint px-[0.16em] text-ink">14&nbsp;ans</span>, par
          curiosité. Je n'ai pas arrêté depuis.
        </p>
        <div className="flex flex-col gap-4.5 text-pretty lg:w-80">
          <p>
            Je travaille surtout avec React, Next.js, Spring Boot et PostgreSQL,
            côté front comme côté back. Pour moi, le bon code résout de vrais
            problèmes et fait plaisir à ceux qui l'utilisent.
          </p>
          <p>
            Le reste du temps&nbsp;: jeux vidéo, DevOps, IA et projets perso.
          </p>
        </div>
      </div>
    </Section>
  );
}
