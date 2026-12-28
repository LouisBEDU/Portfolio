import { useRef, useState, type Ref } from "react";
import { DEFAULT_TECH, projectsUsing, STACK } from "../../data/stack";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";

type TechProps = {
  name: string;
  isSelected: boolean;
  onSelect: (name: string) => void;
};

function Tech({ name, isSelected, onSelect }: TechProps) {
  if (projectsUsing(name).length === 0) {
    return (
      <span className="inline-flex min-h-12 items-center px-1 font-medium">
        {name}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(name)}
      className={`pressable min-h-12 cursor-pointer rounded-[10px] border-3 border-ink px-4 font-bold shadow-chip ${
        isSelected ? "bg-ink text-white" : "bg-white"
      }`}
    >
      {name}
    </button>
  );
}

type TechUsageProps = { tech: string; ref: Ref<HTMLDivElement> };

function TechUsage({ tech, ref }: TechUsageProps) {
  const projects = projectsUsing(tech);

  return (
    <div
      ref={ref}
      aria-live="polite"
      className="border-4 border-ink bg-white shadow-card lg:w-[340px] lg:shrink-0"
    >
      <div className="@container bg-mint px-6.5 py-5.5">
        {/* La taille suit la carte : les noms longs ne doivent pas déborder. */}
        <p className="display text-[clamp(20px,11cqw,42px)] leading-[1.05]">
          {tech}
        </p>
        <p className="mt-1.5 font-bold">
          Utilisé dans {projects.length}{" "}
          {projects.length > 1 ? "projets" : "projet"}
        </p>
      </div>
      <ul>
        {projects.map(({ id, title, context }) => (
          <li key={id} className="border-t-4 border-ink">
            <a
              href={`#${id}`}
              className="block px-6.5 py-4.5 hover:bg-ink hover:text-white"
            >
              <span className="block text-[21px] font-extrabold">{title}</span>
              {context}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Stack() {
  const [selected, setSelected] = useState(DEFAULT_TECH);
  const usageRef = useRef<HTMLDivElement>(null);

  const selectTech = (tech: string) => {
    setSelected(tech);
    // Sur mobile, la carte est au-dessus des touches et peut être hors écran.
    usageRef.current?.scrollIntoView({ block: "nearest" });
  };

  return (
    <Section id="stack" className="border-y-4 border-ink bg-periwinkle">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <SectionTitle>Stack</SectionTitle>
        <p className="font-medium text-pretty sm:w-[340px]">
          Appuie sur une touche pour voir dans quels projets je m'en suis servi.
        </p>
      </div>
      <div className="flex flex-col-reverse gap-9 lg:flex-row lg:items-start lg:gap-10">
        <dl className="flex flex-1 flex-col gap-6.5">
          {STACK.map(({ name, items }) => (
            <div
              key={name}
              className="flex flex-col gap-x-5 gap-y-2.5 sm:flex-row"
            >
              <dt className="shrink-0 leading-12 font-extrabold sm:w-[162px]">
                {name}
              </dt>
              <dd className="flex flex-wrap items-center gap-3">
                {items.map((item) => (
                  <Tech
                    key={item}
                    name={item}
                    isSelected={item === selected}
                    onSelect={selectTech}
                  />
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <TechUsage ref={usageRef} tech={selected} />
      </div>
    </Section>
  );
}
