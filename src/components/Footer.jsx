import Link from "next/link";
import { Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const social = "rounded-xl border border-line bg-surface p-2.5 text-muted transition hover:text-fg";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-2 text-white">
                <Terminal size={16} strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold tracking-tight">Prompt<span className="text-brand-gradient">Craft</span></span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              A community-driven marketplace to discover, copy and share high-quality prompts for ChatGPT, Gemini, Claude, Midjourney and more.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider">Marketplace</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/all-prompts" className="hover:text-accent">All Prompts</Link></li>
              <li><Link href="/all-prompts?search=ChatGPT" className="hover:text-accent">ChatGPT Prompts</Link></li>
              <li><Link href="/all-prompts?search=Midjourney" className="hover:text-accent">Midjourney Prompts</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider">Account</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/dashboard" className="hover:text-accent">Dashboard</Link></li>
              <li><Link href="/dashboard/add-prompt" className="hover:text-accent">Share a Prompt</Link></li>
              <li><Link href="/payment" className="hover:text-accent">Go Premium</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider">Contact</h4>
            <p className="text-sm text-muted">hello@promptcraft.dev</p>
            <p className="mt-1 text-sm text-muted">Dhaka, Bangladesh</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} PromptCraft. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className={social} aria-label="X"><FaXTwitter size={16} /></a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={social} aria-label="GitHub"><FaGithub size={16} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={social} aria-label="LinkedIn"><FaLinkedinIn size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
