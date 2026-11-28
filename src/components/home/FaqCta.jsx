"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";

const faqs = [
  ["Is PromptCraft free?", "Yes. You can browse, copy and review public prompts for free, and add up to 3 prompts. A one-time $5 Premium payment unlocks every premium prompt and removes the limit."],
  ["Why is my prompt pending?", "Every new prompt is reviewed by an admin first. You will see the status in My Prompts, with feedback if it is rejected."],
  ["How do I become a creator?", "Creators get analytics for their prompts. An admin can upgrade your role from the dashboard."],
  ["Is the payment secure?", "Payments are handled by Stripe Checkout. We never see or store your card details."],
];

export default function FaqCta() {
  return (
    <section className="border-t border-line bg-surface py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions," highlight="answered" />
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <motion.details
              key={q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card group p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold">
                {q}
                <ChevronDown size={18} className="shrink-0 text-muted transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
            </motion.details>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 text-center text-white"
        >
          <h3 className="text-2xl font-black tracking-tight">Ready to share your best prompts?</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/90">Join the community, get reviews and watch your prompts get copied.</p>
          <Link href="/auth/signup" className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 transition hover:bg-white/90">Create free account</Link>
        </motion.div>
      </div>
    </section>
  );
}
