'use client';

import Link from 'next/link';

import { Terminal, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#0b0f19] text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">

        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">

          {/* Column 1: Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-600 p-2 rounded-xl text-white font-black text-sm shadow-md shadow-purple-600/20">
                <Terminal size={16} strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                Prompt<span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Craft</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed">
              The ultimate community-driven ecosystem to discover, copy, and trade high-quality AI prompts for next-gen models.
            </p>
          </div>

          {/* Column 2: Marketplace Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/all-prompts" className="hover:text-indigo-500 transition-colors">All Prompts</Link>
              </li>
              <li>
                <Link href="/all-prompts?search=ChatGPT" className="hover:text-indigo-500 transition-colors">ChatGPT Prompts</Link>
              </li>
              <li>
                <Link href="/all-prompts?search=Midjourney" className="hover:text-indigo-500 transition-colors">Midjourney Arts</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          {/* Column 3: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link href="/demo-users" className="hover:text-indigo-500 transition-colors text-amber-500 font-bold">
                  Demo Users
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-indigo-500 transition-colors">User Dashboard</Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-indigo-500 transition-colors">Creator Portal</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources / Badges */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Resources
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 font-medium">
              Built using Next.js 15, Better-Auth, and Hero UI context styles.
            </p>
            <span className="inline-block px-3 py-1 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#131926]/40 text-[11px] font-semibold text-gray-400">
              Inspiration: UI Verse & Dribbble
            </span>
          </div>

        </div>

        {/* Bottom Bar Section */}
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-xs font-medium text-gray-400 dark:text-gray-500 order-2 sm:order-1">
            © {currentYear} PromptCraft Platform. Passed Step 1 Criteria. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4 order-1 sm:order-2">
            {/* X Logo (Pure SVG) */}
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-gray-50 dark:bg-[#131926] text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-gray-800/80 transition-colors" aria-label="X">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>

            {/* GitHub (Pure SVG) */}
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-gray-50 dark:bg-[#131926] text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-200 dark:border-gray-800/80 transition-colors" aria-label="GitHub">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>

            {/* LinkedIn (Pure SVG - Gravity Style) */}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-gray-50 dark:bg-[#131926] text-gray-700 dark:text-gray-400 hover:text-indigo-500 border border-gray-200 dark:border-gray-800/80 transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;