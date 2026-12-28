import { NAV, PROFILE } from "../../data/profile";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b-4 border-ink bg-white px-[clamp(20px,5vw,72px)] py-2.5">
      <a href="#accueil" className="display flex items-center gap-3 text-xl">
        <img
          src="/logo.svg"
          alt=""
          width={48}
          height={48}
          className="size-12"
        />
        {PROFILE.firstName} {PROFILE.lastName}
      </a>
      <nav aria-label="Navigation principale" className="-mx-3">
        <ul className="flex flex-wrap text-[17px] font-bold">
          {NAV.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="block px-3 py-2.5 hover:bg-ink hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
