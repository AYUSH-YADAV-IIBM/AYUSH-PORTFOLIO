import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SectionHeader } from '../ui/SectionHeader';
import { TiltCard } from '../ui/TiltCard';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Capabilities & Interests"
          title="Skills & Technology Stack"
          subtitle="Grouped honestly by area of exploration — no artificial proficiency percentages or inflated ratings."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className={category.priority ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <TiltCard
                maxTilt={5}
                className={`h-full rounded-2xl p-6 ${
                  category.priority
                    ? 'glass-panel border-sky-400/35 bg-gradient-to-br from-sky-950/30 via-[#0d1422]/75 to-[#090c14]/75'
                    : 'glass-panel'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      {category.priority && <Shield className="h-4 w-4 text-sky-400" />}
                      <h3 className="font-display text-xl font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                  {category.priority && (
                    <span className="shrink-0 rounded-full border border-sky-400/35 bg-sky-500/12 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-sky-300 uppercase">
                      Top Priority
                    </span>
                  )}
                </div>

                <div
                  className={`mt-5 grid gap-2.5 ${
                    category.priority ? 'sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-sky-400/30 hover:bg-sky-500/[0.06]"
                    >
                      <span className="text-sm font-medium text-white">{item.name}</span>
                      <span className="text-right font-mono text-[10px] text-slate-400">
                        {item.context}
                      </span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
