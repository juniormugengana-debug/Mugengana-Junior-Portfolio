import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fffef0]/95 backdrop-blur-sm border-b border-[#11120f]/15">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'top')}
          className="font-display text-xl font-medium tracking-tight text-[#11120f] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936]"
          aria-label="Mugengana Junior — Home"
        >
          {PROFILE.brand.slice(0, -1)}
          <span className="text-[#555936]">.</span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#35362e]"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'about')}
            className="hover:text-[#11120f] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'projects')}
            className="hover:text-[#11120f] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936]"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'education')}
            className="hover:text-[#11120f] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936]"
          >
            Education
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'services')}
            className="hover:text-[#11120f] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936]"
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hover:text-[#11120f] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#555936] ${
              currentPage === 'contact' ? 'text-[#11120f] underline font-semibold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('message')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border border-[#11120f]/15 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#555936] min-h-[40px] ${
              currentPage === 'message'
                ? 'bg-[#11120f] text-[#fffef0]'
                : 'bg-[#eff7a8] text-[#11120f] hover:bg-[#e5f18b]'
            }`}
          >
            <span>Send a message</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#11120f]/15 text-[#11120f] hover:bg-[#f4f5dc] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#11120f]/15 bg-[#fffef0] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[
              { label: 'About', page: 'home' as PageRoute, section: 'about' },
              { label: 'Projects', page: 'home' as PageRoute, section: 'projects' },
              { label: 'Education', page: 'home' as PageRoute, section: 'education' },
              { label: 'Focus areas', page: 'home' as PageRoute, section: 'services' },
              { label: 'Contact details', page: 'contact' as PageRoute },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.section)}
                className="text-left px-3 py-3 text-base font-medium text-[#11120f] rounded-lg hover:bg-[#f4f5dc] transition-colors cursor-pointer min-h-[44px]"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
