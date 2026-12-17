import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/10 py-8 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#141612]/65">
        <p>Built by © {PERSONAL_INFO.name}</p>

        <div className="flex items-center gap-5 font-medium">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#141612] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={13} />
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#141612] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} />
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            download="Sneha_Gawande_Resume.pdf"
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
