import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { LEARNING_TIMELINE } from '../../data/timeline';
import type { TimelineMilestone } from '../../data/types';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { SectionHeader } from '../ui/SectionHeader';

const STATUS_BADGE: Record<TimelineMilestone['status'], string> = {
  'Active Focus': 'border-sky-400/40 bg-sky-500/15 text-sky-300',
  'Building Foundation': 'border-blue-400/30 bg-blue-500/12 text-blue-200',
  Ongoing: 'border-white/15 bg-white/5 text-slate-300',
  'Future Goal': 'border-slate-500/35 bg-slate-500/10 text-slate-400',
};

export const LearningSection: React.FC = () => {
  const [customMilestones, setCustomMilestones] = useLocalStorage<TimelineMilestone[]>(
    'ayush-custom-milestones',
    []
  );
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [focusText, setFocusText] = useState('');

  const allMilestones = [...LEARNING_TIMELINE, ...customMilestones];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    const next: TimelineMilestone = {
      id: `custom-${Date.now()}`,
      phase: `Phase ${String(allMilestones.length + 1).padStart(2, '0')}`,
      title: title.trim(),
      description: description.trim(),
      focus: focusText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      status: 'Active Focus',
      isCustom: true,
    };
    setCustomMilestones((prev) => [...prev, next]);
    setTitle('');
    setDescription('');
    setFocusText('');
    setShowForm(false);
  };

  const handleRemove = (id: string) => {
    setCustomMilestones((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <section id="learning" className="relative z-10 px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Timeline"
            title="Learning Journey"
            subtitle="From core programming fundamentals to real-world web builds and a dedicated path toward Cybersecurity."
          />

          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="mb-12 inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white md:self-auto"
          >
            <Plus className="h-3.5 w-3.5 text-sky-400" />
            <span>{showForm ? 'Cancel' : 'Add Milestone'}</span>
          </button>
        </div>

        {/* Add custom milestone form (saved locally) */}
        {showForm && (
          <form
            onSubmit={handleAdd}
            className="glass-panel mb-10 grid gap-4 rounded-2xl p-6 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.18em] text-sky-400 uppercase">
                Add New Milestone (Saved in Browser LocalStorage)
              </p>
            </div>
            <input
              type="text"
              required
              placeholder="Milestone title (e.g. Completed Networking Lab)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
            />
            <input
              type="text"
              placeholder="Focus tags (comma-separated, e.g. Wireshark, TCP/IP)"
              value={focusText}
              onChange={(e) => setFocusText(e.target.value)}
              className="rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400/60"
            />
            <textarea
              required
              rows={2}
              placeholder="Brief description of what you learned or achieved..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-400/60 sm:col-span-2"
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-white px-5 py-2 text-xs font-semibold text-[#050608] transition hover:bg-sky-100"
              >
                Save Milestone
              </button>
            </div>
          </form>
        )}

        {/* Vertical Timeline */}
        <div className="relative space-y-5 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-[1px] bg-gradient-to-b from-sky-400/70 via-white/15 to-transparent sm:left-[15px]"
          />

          {allMilestones.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.25) }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[20px] top-6 h-3 w-3 rounded-full border sm:-left-[30px] ${
                  item.status === 'Active Focus'
                    ? 'border-sky-300 bg-sky-400 shadow-[0_0_12px_#38bdf8]'
                    : 'border-white/30 bg-[#0b101b]'
                }`}
              />

              <div className="glass-panel rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-sky-400 uppercase">
                    {item.phase}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${STATUS_BADGE[item.status]}`}
                    >
                      {item.status}
                    </span>
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="rounded-md p-1 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>

                {item.focus.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
