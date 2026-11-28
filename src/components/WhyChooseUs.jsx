"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Users, Award } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";

const features = [
  { icon: Zap, tone: "text-amber-500 bg-amber-500/10", title: "Production Ready", text: "Every prompt is reviewed by an admin before it goes live, so you can copy it straight into your workflow." },
  { icon: ShieldCheck, tone: "text-emerald-500 bg-emerald-500/10", title: "Moderated & Safe", text: "Reports, rejection feedback and creator warnings keep spam and low-quality content out." },
  { icon: Award, tone: "text-indigo-500 bg-indigo-500/10", title: "Every AI Tool", text: "ChatGPT, Gemini, Claude, Midjourney, Copilot and more, all in one searchable marketplace." },
  { icon: Users, tone: "text-pink-500 bg-pink-500/10", title: "Real Community", text: "Rate, review and bookmark prompts. Creators get analytics on copies and bookmarks." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Why PromptCraft" title="Designed for creators, powered by" highlight="the community" text="Everything you need to find, trust and share great prompts." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="card p-6 transition hover:border-indigo-500/40"
            >
              <span className={`mb-5 inline-flex rounded-xl p-3 ${f.tone}`}><f.icon size={22} /></span>
              <h3 className="mb-2 text-base font-bold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
