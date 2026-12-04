import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#10110f] text-[#d6d7c9] border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[#fffef0] font-medium">
            © {year} {PROFILE.fullName}
          </span>
          <span aria-hidden="true" className="text-white/30">
            ·
          </span>
          <span>{PROFILE.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-[#e9efb6] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('message')}
            className="text-[#e9efb6] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Send a message
          </button>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#e9efb6] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center gap-1 text-[#d6d7c9] hover:text-[#fffef0] cursor-pointer whitespace-nowrap"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
