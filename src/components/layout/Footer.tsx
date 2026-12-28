import { PROFILE } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="bg-tangerine px-[clamp(20px,5vw,72px)] pb-8">
      <div className="mx-auto flex max-w-[1296px] flex-wrap justify-between gap-x-6 gap-y-1 border-t-4 border-ink pt-5 font-bold">
        <span>
          © {new Date().getFullYear()} {PROFILE.firstName} {PROFILE.lastName}
        </span>
        <span>{PROFILE.city}, France</span>
      </div>
    </footer>
  );
}
