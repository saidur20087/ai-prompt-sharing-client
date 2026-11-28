"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PenLine, CodeXml, Megaphone, Palette, Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const cats = [
  { name: "Writing", icon: PenLine }, { name: "Coding", icon: CodeXml }, { name: "Marketing", icon: Megaphone },
  { name: "Design & Art", icon: Palette }, { name: "Business", icon: Briefcase }, { name: "Education", icon: GraduationCap },
];

export default function Categories() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Browse by category" title="Find the right prompt" highlight="faster" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {cats.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link href={`/all-prompts?category=${encodeURIComponent(c.name)}`} className="card flex flex-col items-center gap-3 p-5 text-center transition hover:-translate-y-1 hover:border-indigo-500/40">
                <span className="rounded-xl bg-indigo-500/10 p-3 text-indigo-600 dark:text-indigo-400"><c.icon size={22} /></span>
                <span className="text-sm font-bold">{c.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
