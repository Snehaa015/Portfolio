"use client";

import { useState, type MouseEvent } from "react";
import { PERSONAL_INFO } from "@/data/portfolio";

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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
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
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[260px] sm:max-w-[290px] rounded-3xl bg-white p-3 border border-black/10 shadow-[0_14px_34px_rgba(20,22,18,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,22,18,0.12)]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EFECE6]">
                <img
                  src="/about-photo.jpg"
                  alt={PERSONAL_INFO.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
