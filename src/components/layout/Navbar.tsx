import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { uiStrings } from '../../data/uiStrings';
import { scrollToSection } from '../../utils/scroll';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const navItems = [
    { id: 'about', label: t(uiStrings.navAbout) },
    { id: 'tools', label: t(uiStrings.navTools) },
    { id: 'spotlight', label: t(uiStrings.navSpotlight) },
    { id: 'projects', label: t(uiStrings.navProjects) },
    { id: 'experience', label: t(uiStrings.navExperience) },
    { id: 'education', label: t(uiStrings.navEducation) },
    { id: 'contact', label: t(uiStrings.navContact) },
  ];

  const handleJump = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      scrollToSection(sectionId);
    } else {
      navigate('/');
      window.setTimeout(() => scrollToSection(sectionId), 120);
    }
  };

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-4">
      <div className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-[#495b7d]/30 bg-[#faf8f2]/85 px-4 py-2 text-[#02122f] shadow-[0_8px_28px_rgba(2,18,47,0.10)] backdrop-blur-md dark:border-[#8ba3c5]/25 dark:bg-[#02122f]/82 dark:text-[#f0ecdd]">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#23354d] hover:bg-[#8ba3c5]/20 md:hidden dark:text-[#f0ecdd]"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        {/* Clean Centered Section Links (Revisi #1, #2, #3 applied!) */}
        <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id)}
              className="cursor-pointer text-[13px] font-medium text-[#23354d] transition-colors hover:text-[#02122f] hover:underline hover:underline-offset-4 dark:text-[#c5d4e8] dark:hover:text-[#f0ecdd]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Minimal Right Controls: ID/EN + Dark/Light ONLY */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleLang}
            className="cursor-pointer rounded-full border border-[#495b7d]/35 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#23354d] transition-colors hover:border-[#02122f] hover:text-[#02122f] dark:border-[#8ba3c5]/35 dark:text-[#f0ecdd] dark:hover:border-[#f0ecdd]"
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#495b7d]/35 text-[#23354d] transition-colors hover:border-[#02122f] hover:text-[#02122f] dark:border-[#8ba3c5]/35 dark:text-[#f0ecdd] dark:hover:border-[#f0ecdd]"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-sm rounded-2xl border border-[#495b7d]/30 bg-[#faf8f2]/95 p-3 shadow-lg backdrop-blur-md md:hidden dark:border-[#8ba3c5]/30 dark:bg-[#02122f]/95">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#02122f] hover:bg-[#8ba3c5]/20 dark:text-[#f0ecdd]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
