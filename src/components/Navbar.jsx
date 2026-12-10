import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { heroData, navLinks } from '../data/portfolioData';

export default function Navbar({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 dark:bg-charcoal/95 backdrop-blur-sm border-b-2 border-ink dark:border-inkLight">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="px-2 py-0.5 bg-mustard text-ink font-mono text-sm font-bold border-2 border-ink dark:border-inkLight shadow-brutal-sm dark:shadow-brutal-sm-dark transition-transform duration-150 group-hover:translate-x-[1px] group-hover:translate-y-[1px]">
            {heroData.monogram}
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-[-0.02em] text-ink dark:text-inkLight">
            {heroData.navName}
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-display text-sm font-semibold text-ink/85 dark:text-inkLight/85 hover:text-amberAccent dark:hover:text-mustard transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="nb-btn w-10 h-10 rounded-lg bg-cardLight dark:bg-cardDark text-ink dark:text-inkLight"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={heroData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn px-4 h-10 rounded-lg bg-mustard text-ink text-sm"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="nb-btn md:hidden w-10 h-10 rounded-lg bg-cardLight dark:bg-cardDark text-ink dark:text-inkLight"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden border-t-2 border-ink dark:border-inkLight bg-paper dark:bg-charcoal px-4 py-3">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 px-3 rounded-lg font-display text-sm font-semibold text-ink dark:text-inkLight hover:bg-mustard hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
