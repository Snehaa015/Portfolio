"use client";

import { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const SKILL_ICON_SLUGS: Record<string, string> = {
  JavaScript: "javascript",
  Java: "openjdk",
  Python: "python",
  TypeScript: "typescript",
  "React.js": "react",
  "Next.js": "nextdotjs",
  HTML5: "html5",
  CSS3: "css3",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  MongoDB: "mongodb",
  MySQL: "mysql",
  Firebase: "firebase",
  "Gemini AI": "googlegemini",
  Git: "git",
  GitHub: "github",
  Postman: "postman",
  "VS Code": "visualstudiocode",
  Vercel: "vercel",
  Render: "render",
  Figma: "figma",
  Canva: "canva",
};

function SkillIcon({ name }: { name: string }) {
  const slug = SKILL_ICON_SLUGS[name];
  if (!slug) return null;

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt=""
      width={14}
      height={14}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      className="h-3.5 w-3.5 shrink-0 object-contain transition-transform duration-200 group-hover/pill:brightness-0 group-hover/pill:invert"
    />
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...SKILL_CATEGORIES.map((c) => c.category)];
  const visibleGroups =
    activeCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.category === activeCategory);

  const allSkills = SKILL_CATEGORIES.flatMap((c) => c.skills);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-black/10 bg-[#E6E1D8]/50 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              Technical Skills
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Tools &amp; technologies I build with
            </h2>
          </div>
          <span className="text-xs font-mono text-[#141612]/60">
            {allSkills.length} technologies across {SKILL_CATEGORIES.length}{" "}
            domains
          </span>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[#141612] text-[#F4F5F0] shadow-sm"
                  : "bg-white/75 border border-black/10 text-[#141612]/75 hover:bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento / Structured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleGroups.map((group, idx) => (
            <div
              key={group.category}
              className={`group rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/30 hover:shadow-[0_12px_28px_rgba(20,22,18,0.07)] ${
                activeCategory === "All" && idx === 1 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#141612]/70">
                  {group.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="group/pill inline-flex items-center gap-2 rounded-full bg-white border border-black/10 px-3.5 py-1.5 text-xs font-medium text-[#141612] transition-colors duration-200 hover:bg-[#141612] hover:text-[#F4F5F0]"
                  >
                    <SkillIcon name={skill} />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Continuous Tech Stack Marquee */}
        <div className="mt-10 rounded-full border border-black/10 bg-white/60 backdrop-blur-sm py-3 overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 px-4">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="text-xs font-mono font-medium text-[#141612]/70 whitespace-nowrap flex items-center gap-2.5"
              >
                <SkillIcon name={skill} />
                <span>{skill}</span>
                <span className="ml-3 h-1 w-1 rounded-full bg-[#141612]/35" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
