import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { projectsData } from "@/lib/studioCatalog";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface SelectedWorkSectionProps {
  onViewAllWork: () => void;
}

export function SelectedWorkSection({ onViewAllWork }: SelectedWorkSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="py-14 sm:py-20 md:py-28 bg-[#041612] text-white border-t border-[#00D285]/15 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.04,
              },
            },
          }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-[#00D285]/15"
        >
          <div className="space-y-2.5 sm:space-y-3">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
                },
              }}
              className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#00D285] font-semibold"
            >
              <span className="h-px w-6 bg-[#00D285]" />
              <span>04 / Selected Work</span>
            </motion.div>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
                },
              }}
              className="text-2xl sm:text-3xl md:text-fluid-section font-display font-bold uppercase text-white tracking-tight leading-tight"
            >
              Selected{" "}
              <span className="text-[#00D285] underline decoration-[#00D285] decoration-4 underline-offset-8">
                Work.
              </span>
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
                },
              }}
              className="text-xs sm:text-base font-sans text-[#A4CBB7] max-w-xl"
            >
              Live websites built for real businesses. Click any project to open it directly.
            </motion.p>
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
              },
            }}
          >
            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                onViewAllWork();
              }}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#00D285] hover:text-white group self-start md:self-end cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <span>VIEW ALL WORK</span>
              <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        {/* Clean Project Grid: Photo + Name + Open Project */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{
                opacity: 0,
                y: shouldReduceMotion ? 0 : 24,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1] as const,
              }}
              className="group rounded-2xl bg-[#06211A] border border-[#00D285]/20 hover:border-[#00D285]/55 overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all duration-200 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D285]"
            >
              {/* Clean Website Preview Photo */}
              <div className="relative aspect-[21/10] bg-[#041510] overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.category} website designed and developed by ZIVDEV`}
                  width={640}
                  height={305}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>

              {/* Simple Footer: Project Name & Open Project */}
              <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#00D285]/15 flex items-center justify-between gap-4 bg-[#06211A]">
                <h3 className="font-display font-bold text-base sm:text-xl text-white tracking-tight group-hover:text-[#00D285] transition-colors truncate">
                  {project.title}
                </h3>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#00D285] group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                  <span>Open Project</span>
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <MagneticButton
            variant="primary"
            href="/work"
            onClick={(e) => {
              e?.preventDefault();
              onViewAllWork();
            }}
          >
            <span>VIEW ALL WORK</span>
            <ArrowRight size={15} />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

export default SelectedWorkSection;
