import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/site';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education"
          subtitle="Building a strong computer applications foundation alongside practical cybersecurity self-study."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <TiltCard
            maxTilt={3.5}
            className="glass-panel rounded-3xl border-sky-400/25 p-7 sm:p-10"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <span className="inline-flex rounded-full border border-sky-400/35 bg-sky-500/12 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-sky-300 uppercase">
                    {EDUCATION_DATA.status}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {EDUCATION_DATA.degree}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-300 sm:text-sm">
                    University: {EDUCATION_DATA.university}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-sky-400 uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Subjects</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {EDUCATION_DATA.subjects.map((subject, idx) => (
                  <div
                    key={subject}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="font-mono text-[10px] text-sky-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
};
