import { ArrowUpRight, Award, Briefcase, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from "@/data/portfolio";

export default function Credentials() {
  return (
    <>
      {/* Experience & Leadership Section */}
      <section
        id="experience"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-black/10 bg-[#E6E1D8]/50"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              Experience
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Work &amp; Leadership
            </h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.role}-${exp.organization}`}
                className="rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-black/25 hover:shadow-[0_14px_30px_rgba(20,22,18,0.08)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#141612] text-[#F4F5F0]">
                      <Briefcase size={16} />
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#141612]">
                        {exp.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#141612]/70">
                        {exp.organization} • {exp.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-medium text-[#141612]/65">
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 pl-1">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-[#141612]/80 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#141612]/50 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              Education
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Academic Background
            </h2>
          </div>

          <div className="rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-black/25 hover:shadow-[0_14px_30px_rgba(20,22,18,0.08)]">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#141612] text-[#F4F5F0]">
                <GraduationCap size={20} />
              </span>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#141612]">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-sm text-[#141612]/80">
                  {EDUCATION.institution}
                </p>
                <p className="mt-0.5 text-xs text-[#141612]/60">
                  {EDUCATION.location} • {EDUCATION.duration}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center rounded-full bg-white border border-black/10 px-4 py-2 text-xs sm:text-sm font-semibold text-[#141612] shrink-0">
              CGPA: {EDUCATION.cgpa}
            </span>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        id="credentials"
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 border-t border-black/10 bg-[#E6E1D8]/50"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
              Certifications
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
              Verified Credentials
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.title}
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#F4F5F0] border border-black/10 p-5 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-black/30 hover:shadow-[0_14px_30px_rgba(20,22,18,0.08)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#141612] group-hover:underline underline-offset-2">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#141612]/65">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white border border-black/10 text-[#141612]">
                    <Award size={15} />
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#141612]/80">
                  <span>Verify Certificate</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
