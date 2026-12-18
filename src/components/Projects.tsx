"use client";

import { useState, type MouseEvent } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { PROJECTS, type Project } from "@/data/portfolio";

const FILTERS = ["All", "AI", "E-Commerce", "FinTech"];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<Project | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(filter));

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              Featured Projects
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Production-ready systems &amp; applications
            </h2>
          </div>
          <p className="text-xs text-[#141612]/60 font-mono">
            Hover row to preview • Click for architecture
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                filter === f
                  ? "bg-[#141612] text-[#F4F5F0]"
                  : "bg-white/75 border border-black/10 text-[#141612]/75 hover:bg-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Interactive Hover-Preview List */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHovered(null)}
          className="relative divide-y divide-black/10 border-y border-black/10"
        >
          {/* Floating Cursor-Following Preview Card (Desktop) */}
          {hovered && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-40 hidden lg:block w-80 h-52 rounded-2xl overflow-hidden border border-black/15 bg-white shadow-2xl transition-opacity duration-150"
              style={{
                transform: `translate3d(${cursor.x - 160}px, ${cursor.y - 104}px, 0)`,
              }}
            >
              <img
                src={hovered.image}
                alt={hovered.title}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-black/15 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-white/25 text-white text-xs font-semibold shadow-lg">
                  View
                </span>
              </div>
            </div>
          )}
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setHovered(project)}
              onClick={() => setSelected(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelected(project);
              }}
              className="group cursor-pointer py-5 sm:py-6 px-2 sm:px-4 grid grid-cols-12 items-center gap-3 transition-all duration-300 hover:bg-white/75 hover:translate-x-1.5 hover:shadow-sm rounded-xl"
            >
              <div className="col-span-9 sm:col-span-5">
                <h3 className="text-base sm:text-lg font-semibold text-[#141612] group-hover:translate-x-1 transition-transform">
                  {project.title}
                </h3>
                <p className="text-xs text-[#141612]/65">{project.subtitle}</p>
              </div>

              <span className="hidden md:block md:col-span-2 text-xs font-medium text-[#141612]/65">
                {project.category}
              </span>

              <span className="hidden sm:block sm:col-span-4 md:col-span-3 text-xs text-[#141612]/70 truncate">
                {project.techStack.slice(0, 4).join(" • ")}
              </span>

              <div className="col-span-3 sm:col-span-3 md:col-span-2 flex items-center justify-end gap-2 sm:gap-3">
                <span className="hidden sm:inline font-mono text-[11px] text-[#141612]/55">
                  {project.duration.split(" ").pop()}
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${project.title} live demo`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141612] hover:bg-[#141612] hover:text-white active:scale-95 transition-all"
                >
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Project Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#F4F5F0] border border-black/15 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelected(null)}
              className="cursor-pointer absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[#141612] hover:bg-neutral-100"
            >
              <X size={16} />
            </button>

            <span className="text-xs font-semibold uppercase tracking-wider text-[#141612]/55">
              {selected.category} • {selected.duration}
            </span>
            <h3
              id="modal-title"
              className="mt-1 text-2xl sm:text-3xl font-semibold text-[#141612]"
            >
              {selected.title} — {selected.subtitle}
            </h3>

            <div className="mt-4 rounded-2xl overflow-hidden border border-black/10">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-48 sm:h-56 object-cover object-top"
              />
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#141612]/80 leading-relaxed">
              {selected.description}
            </p>

            <div className="mt-6 space-y-5">
              <div className="rounded-2xl bg-white border border-black/10 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141612]/60">
                  Technical Architecture
                </h4>
                <p className="mt-1.5 text-sm text-[#141612]/85 leading-relaxed">
                  {selected.architecture}
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-black/10 p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141612]/60">
                  Problem Solved
                </h4>
                <p className="mt-1.5 text-sm text-[#141612]/85 leading-relaxed">
                  {selected.problemSolved}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141612]/60 mb-2.5">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selected.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#141612]/85"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[#141612]"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141612]/60 mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selected.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white border border-black/10 px-3 py-1 text-xs font-medium text-[#141612]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-black/10 flex justify-end">
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#141612] px-5 py-2.5 text-sm font-medium text-[#F4F5F0] hover:bg-[#2A2D26]"
              >
                <span>Open Live Application</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
