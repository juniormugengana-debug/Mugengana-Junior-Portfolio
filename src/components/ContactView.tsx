import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, ArrowLeft } from 'lucide-react';
import { PageRoute, PROFILE } from '../data/portfolioData';

interface ContactViewProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback handled by direct mailto link
    }
  };

  return (
    <section className="bg-[#fffef0] py-16 sm:py-24 min-h-[calc(100vh-140px)]">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52544a] hover:text-[#11120f] mb-8 cursor-pointer min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to portfolio</span>
        </button>

        <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
          Contact details
        </p>

        <h1 className="font-display font-normal tracking-[-0.04em] text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.02] mt-3 mb-5 text-[#11120f] text-balance">
          Let’s start
          <br />a conversation.
        </h1>

        <p className="text-base sm:text-lg text-[#4e5047] max-w-[620px] leading-relaxed">
          For job opportunities, collaborations, questions about my projects, or
          professional networking, use the options below.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-10">
          {/* Email Card */}
          <section className="p-6 sm:p-7 border border-[#11120f]/16 bg-[#f4f5dc] rounded-lg flex flex-col justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f]">
                Email
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4e5047] leading-relaxed">
                Use email for professional enquiries, opportunities, and collaboration.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm sm:text-base font-semibold text-[#11120f] underline underline-offset-4 hover:text-[#555936] break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#11120f]/20 bg-[#fffef0] text-xs font-semibold text-[#11120f] hover:bg-[#eff7a8] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('message')}
                className="inline-flex items-center gap-2 bg-[#eff7a8] text-[#11120f] border border-[#11120f]/16 rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-[#e5f18b] transition-colors cursor-pointer min-h-[42px]"
              >
                <span>Send a message instead</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* LinkedIn Card */}
          <section className="p-6 sm:p-7 border border-[#11120f]/16 bg-[#f4f5dc] rounded-lg flex flex-col justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f]">
                LinkedIn
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4e5047] leading-relaxed">
                Connect with me to follow my learning and professional development.
              </p>
              <p className="mt-4 text-sm sm:text-base">
                <strong className="text-[#11120f]">Profile: </strong>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#11120f] underline underline-offset-4 hover:text-[#555936] break-all"
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </p>
            </div>

            <div>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#11120f]/25 bg-[#fffef0] text-sm font-semibold text-[#11120f] hover:bg-[#eff7a8] transition-colors min-h-[42px]"
              >
                <span>Open LinkedIn profile</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Location Card */}
          <section className="p-6 sm:p-7 border border-[#11120f]/16 bg-[#f4f5dc] rounded-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f]">
              Location
            </h2>
            <p className="mt-2.5 text-base font-semibold text-[#11120f]">
              {PROFILE.location}
            </p>
            <p className="mt-2 text-sm text-[#52544a] leading-relaxed">
              For privacy, this portfolio does not display a home or street address.
            </p>
          </section>

          {/* Professional Topics Card */}
          <section className="p-6 sm:p-7 border border-[#11120f]/16 bg-[#f4f5dc] rounded-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f]">
              Professional topics
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4e5047] leading-relaxed">
              Digital marketing support, audience research, strategy coursework, IT
              learning, networking, and entry-level opportunities.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#555936]">
              {PROFILE.professionalTopics.map((topic, idx) => (
                <React.Fragment key={topic}>
                  <span>{topic}</span>
                  {idx < PROFILE.professionalTopics.length - 1 && (
                    <span aria-hidden="true">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};
