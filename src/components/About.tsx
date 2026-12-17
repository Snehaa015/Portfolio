"use client";

import { useState, type MouseEvent } from "react";
import { Briefcase, Calendar, Code2, Database, Layers, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const FOCUS_AREAS = [
  {
    icon: Layers,
    title: "Full-Stack Architecture",
    desc: "End-to-end web applications with React, Next.js, Node.js, and Express.js.",
  },
  {
    icon: Code2,
    title: "REST APIs & Auth",
    desc: "Stateless JWT authentication, RBAC, payment gateways, and third-party AI APIs.",
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Structured schemas and queries across MongoDB, MySQL, and Firebase.",
  },
  {
    icon: Terminal,
    title: "Debugging & Delivery",
    desc: "Agile collaboration, performance optimization, Git workflows, and CI/CD.",
  },
];

export default function About() {
  const [mouse, setMouse] = useState({ x: -300, y: -300 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              About
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Engineering with clarity &amp; purpose
            </h2>
          </div>
          <span className="text-xs font-medium text-[#141612]/60">
            {PERSONAL_INFO.location}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setMouse({ x: -300, y: -300 })}
              className="relative overflow-hidden rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-black/25 hover:shadow-[0_14px_30px_rgba(20,22,18,0.08)]"
            >
              {/* Subtle Cursor Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(260px circle at ${mouse.x}px ${mouse.y}px, rgba(20, 22, 18, 0.05), transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <p className="text-base sm:text-lg text-[#141612]/85 leading-relaxed">
                  I&apos;m a{" "}
                  <span className="font-semibold text-emerald-800">
                    Computer Science &amp; Engineering graduate
                  </span>{" "}
                  focused on building{" "}
                  <span className="font-semibold text-emerald-800">
                    end-to-end web applications
                  </span>
                  , scalable backend APIs, and responsive user interfaces. I
                  enjoy solving technical problems, debugging, and shipping
                  reliable software. Seeking entry-level{" "}
                  <span className="font-semibold text-emerald-800">
                    SDE, Associate Software Engineer, Full Stack, MERN Stack, or
                    Frontend Developer
                  </span>{" "}
                  roles.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-4 py-2.5 text-xs font-mono font-medium text-emerald-800">
                <Calendar size={14} className="text-emerald-700 shrink-0" />
                <span>Immediate Joiner • Full-Time</span>
              </div>

              <div className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-4 py-2.5 text-xs font-mono font-medium text-emerald-800">
                <Briefcase size={14} className="text-emerald-700 shrink-0" />
                <span>SDE • ASE • Full Stack • MERN • Frontend</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {FOCUS_AREAS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/70 border border-black/10 p-4 flex items-start gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_10px_24px_rgba(20,22,18,0.07)]"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#141612] text-[#F4F5F0]">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#141612]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#141612]/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
