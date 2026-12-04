import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowUp, Copy, Check } from 'lucide-react';
import {
  APPROACH_STEPS,
  CourseworkProject,
  EDUCATION_ITEMS,
  EducationCategory,
  FOCUS_AREAS,
  PageRoute,
  PROFILE,
  ProjectCategory,
  PROJECTS,
} from '../data/portfolioData';

interface HomeViewProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectProject: (project: CourseworkProject) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProject,
}) => {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [educationFilter, setEducationFilter] = useState<EducationCategory>('all');
  const [emailCopied, setEmailCopied] = useState(false);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const filteredEducation =
    educationFilter === 'all'
      ? EDUCATION_ITEMS
      : EDUCATION_ITEMS.filter((e) => e.category === educationFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      onNavigate('contact');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#10110f] text-[#fffef0] border-b border-white/10"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 78% 22%, rgba(161, 139, 104, 0.36) 0%, rgba(75, 58, 40, 0.28) 38%, rgba(16, 17, 15, 0.96) 78%)',
        }}
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#e4e9b2]">
                  {PROFILE.heroEyebrow}
                </p>

                <h1 className="font-display font-normal tracking-[-0.04em] text-[clamp(3rem,6.5vw,5.6rem)] leading-[0.98] mt-6 mb-6 text-balance">
                  Hi, I’m
                  <br />
                  <em className="italic text-[#eff4c5]">Mugengana</em> Junior.
                </h1>

                <p className="max-w-[580px] text-base sm:text-lg text-[#e7e3d6] leading-relaxed">
                  {PROFILE.heroLead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'projects')}
                    className="inline-flex items-center gap-2 bg-[#eff7a8] text-[#11120f] px-6 py-3 rounded-full text-sm font-semibold border border-black/10 hover:bg-[#e5f18b] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    <span>Explore my projects</span>
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#fffef0] border border-[#fffef0]/40 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="mt-12 text-xs sm:text-sm text-[#d0c9b9] tracking-wide">
                {PROFILE.heroNote}
              </p>
            </div>

            {/* Right Column: Matching-height Editorial Discipline Plate */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-xl bg-[#171815]/90 border border-white/15 p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                  <span className="text-xs font-medium tracking-wider text-[#eff7a8]">
                    Discipline Intersection
                  </span>
                  <span className="font-mono-tabular text-xs text-[#c9cabb]">
                    03 Coursework Studies
                  </span>
                </div>

                {/* Custom Geometric Intersection Diagram */}
                <div className="py-2">
                  <svg
                    viewBox="0 0 360 156"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Intersection of Digital Marketing, Business Strategy, and Information Technology"
                  >
                    <circle
                      cx="125"
                      cy="78"
                      r="52"
                      fill="rgba(239, 247, 168, 0.06)"
                      stroke="rgba(239, 247, 168, 0.45)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="180"
                      cy="78"
                      r="52"
                      fill="rgba(255, 254, 240, 0.04)"
                      stroke="rgba(255, 254, 240, 0.35)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="235"
                      cy="78"
                      r="52"
                      fill="rgba(239, 247, 168, 0.05)"
                      stroke="rgba(239, 247, 168, 0.35)"
                      strokeWidth="1"
                    />
                    <text
                      x="92"
                      y="74"
                      textAnchor="middle"
                      fill="#eff7a8"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Digital
                    </text>
                    <text
                      x="92"
                      y="87"
                      textAnchor="middle"
                      fill="#eff7a8"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Marketing
                    </text>

                    <text
                      x="180"
                      y="74"
                      textAnchor="middle"
                      fill="#fffef0"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Business
                    </text>
                    <text
                      x="180"
                      y="87"
                      textAnchor="middle"
                      fill="#fffef0"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Strategy
                    </text>

                    <text
                      x="268"
                      y="74"
                      textAnchor="middle"
                      fill="#e4e9b2"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      IT &amp;
                    </text>
                    <text
                      x="268"
                      y="87"
                      textAnchor="middle"
                      fill="#e4e9b2"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Networking
                    </text>
                  </svg>
                </div>

                {/* Quick Jump List to Coursework */}
                <div className="border-t border-white/12 pt-4">
                  <p className="text-xs text-[#c9cabb] mb-3">
                    Select a coursework study to inspect:
                  </p>
                  <div className="divide-y divide-white/10">
                    {PROJECTS.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="w-full py-2.5 flex items-center justify-between gap-3 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#eff7a8]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono-tabular text-xs text-[#eff7a8] shrink-0">
                            {project.number}
                          </span>
                          <span className="text-sm text-[#fffef0] group-hover:text-[#eff7a8] transition-colors truncate">
                            {project.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#c9cabb] group-hover:text-[#eff7a8] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-[#f4f5dc] py-20 sm:py-24 border-b border-[#11120f]/12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
                A little about me
              </p>
              <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 text-[#11120f] text-balance">
                Curious by nature.
                <br />
                Purposeful by design.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-[1.05rem] text-[#2c2e27] leading-relaxed max-w-[65ch]"
                >
                  {paragraph}
                </p>
              ))}

              {/* Unboxed skill metadata per zero-pill discipline */}
              <div className="pt-4 border-t border-[#11120f]/15">
                <p className="text-xs font-semibold tracking-wider text-[#555936] mb-2">
                  Core learning areas
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-[#11120f]">
                  {PROFILE.skillsList.map((skill, idx) => (
                    <React.Fragment key={skill}>
                      <span>{skill}</span>
                      {idx < PROFILE.skillsList.length - 1 && (
                        <span aria-hidden="true" className="text-[#555936]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <blockquote className="font-display italic text-2xl sm:text-3xl leading-[1.35] text-center max-w-[860px] mx-auto mt-16 sm:mt-20 text-[#11120f] text-balance">
            {PROFILE.quotePrefix}
            <span className="text-[#555936]">{PROFILE.quoteHighlight}</span>
            {PROFILE.quoteSuffix}
          </blockquote>
        </div>
      </section>

      {/* Projects / Coursework Section */}
      <section id="projects" className="bg-[#10110f] text-[#fbfce7] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#dfe8a4]">
                Selected coursework
              </p>
              <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 text-balance">
                Projects with
                <br />a point of view.
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-base text-[#c9cabb] leading-relaxed max-w-[56ch]">
                A selection of learning projects that demonstrate how I approach audiences,
                strategy, and digital experiences. These are coursework projects, presented
                honestly as examples of my developing skills.
              </p>

              {/* Functional Segmented Filter */}
              <div
                role="group"
                aria-label="Filter coursework projects"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/8 border border-white/12"
              >
                {[
                  { id: 'all' as ProjectCategory, label: 'All studies' },
                  { id: 'research' as ProjectCategory, label: 'Research' },
                  { id: 'strategy' as ProjectCategory, label: 'Strategy' },
                  { id: 'usability' as ProjectCategory, label: 'Usability' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setProjectFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                      projectFilter === tab.id
                        ? 'bg-[#eff7a8] text-[#11120f]'
                        : 'text-[#d6d7c9] hover:text-[#fffef0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-white/18 bg-[#141512] rounded-lg p-6 sm:p-7 flex flex-col justify-between min-h-[320px] hover:border-[#eff7a8]/70 hover:-translate-y-1 transition-all duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-3xl text-[#dce69a]">
                      {project.number}
                    </span>
                    <span className="text-xs text-[#9c9d90]">Coursework</span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#fffef0] mt-6 mb-3 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#c9cabb] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/12 space-y-4">
                  {/* Unboxed metadata per zero-pill discipline */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#c9cabb]">
                    {project.topics.map((topic, idx) => (
                      <React.Fragment key={topic}>
                        <span>{topic}</span>
                        {idx < project.topics.length - 1 && (
                          <span aria-hidden="true" className="text-white/30">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#eff7a8] hover:underline underline-offset-4 cursor-pointer min-h-[40px]"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Learning Section */}
      <section id="education" className="bg-[#fffef0] py-20 sm:py-24 border-b border-[#11120f]/12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
                Education &amp; learning
              </p>
              <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 text-[#11120f] text-balance">
                Building a
                <br />
                broader skill set.
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-base text-[#33352d] leading-relaxed max-w-[56ch]">
                My learning combines business and digital marketing with developing technical
                knowledge in networking and cybersecurity. These entries describe my study
                areas; specific certificates can be added as they are earned.
              </p>

              <div
                role="group"
                aria-label="Filter education entries"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#f4f5dc] border border-[#11120f]/12"
              >
                {[
                  { id: 'all' as EducationCategory, label: 'All learning' },
                  { id: 'business' as EducationCategory, label: 'Business & Marketing' },
                  { id: 'technology' as EducationCategory, label: 'IT & Cybersecurity' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEducationFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[36px] ${
                      educationFilter === tab.id
                        ? 'bg-[#11120f] text-[#fffef0]'
                        : 'text-[#35362e] hover:text-[#11120f]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {filteredEducation.map((item) => (
              <div
                key={item.id}
                className="pt-6 border-t border-[#11120f]/18 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#555936]">{item.focus}</p>
                  <h3 className="text-xl font-semibold text-[#11120f] mt-1.5 mb-2">
                    {item.institution}
                  </h3>
                  <p className="text-sm text-[#4e5047] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas / Services */}
      <section id="services" className="bg-[#fffef0] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
                What I’m developing
              </p>
              <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 text-[#11120f] text-balance">
                Where I can
                <br />
                add value.
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base text-[#33352d] leading-relaxed max-w-[56ch]">
                My portfolio is growing alongside my studies. These are the areas I’m
                building capability in and would be excited to contribute to with
                appropriate guidance and experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FOCUS_AREAS.map((area) => (
              <div key={area.id} className="pt-6 border-t border-[#11120f]/18">
                <span className="font-mono-tabular text-sm font-medium text-[#555936]">
                  {area.number}
                </span>
                <h3 className="text-xl font-semibold text-[#11120f] mt-3 mb-2">
                  {area.title}
                </h3>
                <p className="text-sm text-[#4e5047] leading-relaxed mb-4">
                  {area.description}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#35362e]">
                  {area.capabilities.map((cap, idx) => (
                    <React.Fragment key={cap}>
                      <span>{cap}</span>
                      {idx < area.capabilities.length - 1 && (
                        <span aria-hidden="true" className="text-[#555936]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="bg-[#f4f5dc] py-20 sm:py-24 border-y border-[#11120f]/12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
              My working approach
            </p>
            <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 mb-5 text-[#11120f] text-balance">
              Clear thinking.
              <br />
              Careful execution.
            </h2>
            <p className="text-base text-[#33352d] leading-relaxed">
              I value work that is useful, understandable, and made with the audience in
              mind. I’m committed to learning, accepting feedback, and improving each
              iteration.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#e9edb9] border border-[#11120f]/12 rounded-lg p-7 sm:p-9">
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f]">
                From idea to improvement
              </h3>
              <p className="text-sm text-[#35362e] mt-1.5">
                A simple approach I bring to learning projects:
              </p>

              <ul className="mt-6 divide-y divide-[#11120f]/16">
                {APPROACH_STEPS.map((step) => (
                  <li key={step.number} className="py-3.5 flex items-start gap-4">
                    <span className="font-mono-tabular text-sm font-medium text-[#35362e] min-w-[28px] pt-0.5">
                      {step.number}
                    </span>
                    <div>
                      <strong className="block text-sm font-semibold text-[#11120f]">
                        {step.title}
                      </strong>
                      <span className="text-sm text-[#35362e]">{step.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Section */}
      <section id="contact" className="bg-[#fffef0] py-20 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#555936]">
              Let’s connect
            </p>
            <h2 className="font-display font-normal tracking-[-0.04em] text-4xl sm:text-5xl leading-[1.04] mt-3 mb-5 text-[#11120f] text-balance">
              Have a project or opportunity in mind?
            </h2>
            <p className="text-base text-[#33352d] leading-relaxed max-w-[48ch]">
              I’m open to connecting with people working in digital marketing, business, and
              IT, and to opportunities where I can contribute, learn, and grow.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('message')}
                className="inline-flex items-center gap-2 bg-[#eff7a8] text-[#11120f] px-6 py-3 rounded-full text-sm font-semibold border border-[#11120f]/15 hover:bg-[#e5f18b] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
              >
                <span>Send a message</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#11120f] border border-[#11120f]/25 hover:bg-[#f4f5dc] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
              >
                <span>View contact details</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home', 'top')}
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#52544a] hover:text-[#11120f] cursor-pointer whitespace-nowrap min-h-[44px]"
              >
                <span>Back to top</span>
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#f4f5dc] border border-[#11120f]/16 rounded-lg p-7 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#555936]">
                  Direct channels
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#11120f] mt-2">
                  Learning. Building. Improving.
                </h3>
              </div>

              <dl className="space-y-3.5 text-sm border-t border-[#11120f]/15 pt-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="font-semibold text-[#11120f]">Email</dt>
                  <dd className="flex items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#11120f] underline underline-offset-4 hover:text-[#555936]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#11120f]/20 bg-[#fffef0] text-xs font-medium text-[#11120f] hover:bg-[#eff7a8] transition-colors cursor-pointer"
                      aria-label="Copy email address"
                    >
                      {emailCopied ? (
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
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="font-semibold text-[#11120f]">LinkedIn</dt>
                  <dd>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#11120f] underline underline-offset-4 hover:text-[#555936]"
                    >
                      <span>{PROFILE.linkedinDisplay}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                  <dt className="font-semibold text-[#11120f]">Location</dt>
                  <dd className="text-[#35362e]">{PROFILE.location}</dd>
                </div>
              </dl>

              <p className="text-xs text-[#4e5047] border-t border-[#11120f]/15 pt-4 leading-relaxed">
                <strong>Education:</strong> BYU-Pathway Worldwide &amp; University of Kigali ·{' '}
                <strong>Additional learning:</strong> Cisco Networking Academy &amp;
                Cybersecurity (Ethical Hacking)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
