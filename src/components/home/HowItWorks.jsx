"use client";

import { motion } from "framer-motion";
import { Search, Copy, CirclePlus } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  { icon: Search, title: "1. Discover", text: "Search by title, tag or AI tool, then filter by category and difficulty." },
  { icon: Copy, title: "2. Copy & Use", text: "Copy a prompt in one click and paste it into your favourite AI tool." },
  { icon: CirclePlus, title: "3. Share Yours", text: "Publish your own prompts. Once approved they reach the whole community." },
];

export default function HowItWorks() {
  return (
    <section className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="From idea to result in" highlight="three steps" />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              className="card p-8 text-center"
            >
              <span className="mx-auto mb-5 inline-flex rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-4 text-white"><s.icon size={24} /></span>
              <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
              <p className="text-sm text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
