import type { Project } from "../../data/projects";
import ButtonLink from "./ButtonLink";

type ProjectCardProps = {
  project: Project;
  size?: "featured" | "medium" | "small";
};

export default function ProjectCard({
  project,
  size = "medium",
}: ProjectCardProps) {
  const { id, title, context, description, stack, Illustration, link } =
    project;
  const isFeatured = size === "featured";

  const titleSize = {
    featured: "text-[clamp(36px,4.4vw,62px)] leading-none",
    medium: "text-[clamp(28px,2.8vw,40px)] leading-[1.05]",
    small: "text-[28px] leading-[1.05]",
  }[size];

  return (
    <article
      id={id}
      className={`flex flex-col border-4 border-ink bg-white ${
        isFeatured ? "shadow-feature lg:flex-row" : "shadow-card"
      }`}
    >
      <div
        className={`border-b-4 border-ink ${
          isFeatured
            ? "flex items-end bg-periwinkle lg:w-[52%] lg:shrink-0 lg:border-r-4 lg:border-b-0"
            : ""
        }`}
      >
        <Illustration />
      </div>
      <div
        className={`flex grow flex-col gap-3.5 ${
          isFeatured
            ? "justify-center p-[clamp(24px,3.2vw,48px)]"
            : "p-[clamp(22px,2.4vw,34px)]"
        }`}
      >
        <h3 className={`display ${titleSize}`}>{title}</h3>
        {description.map((paragraph) => (
          <p key={paragraph} className="text-pretty">
            {paragraph}
          </p>
        ))}
        <p className="font-bold">
          {context}. {stack.join(", ")}
        </p>
        {link &&
          (isFeatured ? (
            <ButtonLink
              href={link.href}
              target="_blank"
              rel="noreferrer"
              tone="mint"
              className="mt-2 self-start"
            >
              {link.label}
            </ButtonLink>
          ) : (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="mt-auto self-start py-2.5 font-bold underline decoration-3 underline-offset-5 hover:bg-ink hover:text-white"
            >
              {link.label}
            </a>
          ))}
      </div>
    </article>
  );
}
