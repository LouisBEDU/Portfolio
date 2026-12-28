import type { ReactNode } from "react";
import { COMPANY, EDUCATION } from "../../data/career";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";

type PanelProps = { title: string; tone: string; children: ReactNode };

function Panel({ title, tone, children }: PanelProps) {
  return (
    <div className="divide-y-4 divide-ink border-4 border-ink bg-white shadow-card">
      <h3 className={`display px-7 py-5 text-[28px] leading-[1.1] ${tone}`}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function Experience() {
  const { name, summary, current, previous } = COMPANY;

  return (
    <Panel title="Expérience" tone="bg-tangerine">
      <div className="p-7">
        <h4 className="display text-[clamp(30px,3vw,42px)] leading-[1.05]">
          {name}
        </h4>
        <p className="mt-2 font-bold">{summary}</p>
      </div>
      <div className="bg-periwinkle p-7">
        <h5 className="text-[28px] leading-tight font-extrabold">
          {current.title}
        </h5>
        <p className="mb-2.5 font-bold">{current.period}</p>
        <p className="text-pretty">{current.description}</p>
      </div>
      {previous.map(({ title, period, description }) => (
        <div
          key={title}
          className="flex flex-col gap-x-6 gap-y-1 px-7 py-5 sm:flex-row"
        >
          <div className="shrink-0 sm:w-[190px]">
            <h5 className="text-xl leading-[1.3] font-extrabold">{title}</h5>
            <p className="text-[17px] font-medium">{period}</p>
          </div>
          <p className="text-pretty">{description}</p>
        </div>
      ))}
    </Panel>
  );
}

function Education() {
  return (
    <Panel title="Formation" tone="bg-mint">
      {EDUCATION.map(({ title, period, description }) => (
        <div key={title} className="p-7">
          <p className="font-bold">{period}</p>
          <h4 className="mt-0.5 mb-2.5 text-2xl leading-tight font-extrabold">
            {title}
          </h4>
          <p className="text-pretty">{description}</p>
        </div>
      ))}
    </Panel>
  );
}

export default function Career() {
  return (
    <Section id="parcours">
      <SectionTitle>Parcours</SectionTitle>
      <div className="mt-11 grid items-start gap-x-9 gap-y-11 lg:grid-cols-2">
        <Experience />
        <Education />
      </div>
    </Section>
  );
}
