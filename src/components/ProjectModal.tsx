import React, { useEffect } from 'react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { CourseworkProject } from '../data/portfolioData';
import { CaseStudyVisual } from './CaseStudyVisual';

interface ProjectModalProps {
  project: CourseworkProject | null;
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onDiscussProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#10110f]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#11120f] text-[#fbfce7] border border-white/18 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#11120f]/95 backdrop-blur-sm border-b border-white/12">
          <div className="flex items-center gap-3 text-xs text-[#c9cabb]">
            <span className="font-mono-tabular text-[#eff7a8] font-medium">
              Case Study {project.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.context}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/18 text-[#fbfce7] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Close case study"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <h2
              id="case-study-title"
              className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#fffef0] text-balance"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-base text-[#d6d7c9] leading-relaxed">
              {project.summary}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#eff7a8]/90">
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
          </div>

          {/* Diagram Visual */}
          <CaseStudyVisual projectId={project.id} />

          {/* Objective & Takeaway */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/12">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#eff7a8] uppercase">
                Coursework Objective
              </h3>
              <p className="mt-2 text-sm text-[#d6d7c9] leading-relaxed">
                {project.objective}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#eff7a8] uppercase">
                Core Takeaway
              </h3>
              <p className="mt-2 text-sm text-[#d6d7c9] leading-relaxed">
                {project.keyTakeaway}
              </p>
            </div>
          </div>

          {/* Structured Approach & Deliverables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/12">
            <div>
              <h3 className="text-sm font-semibold text-[#fffef0]">
                Analytical Approach
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#c9cabb]">
                {project.approachPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#eff7a8] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#fffef0]">
                Coursework Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#c9cabb]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 mt-0.5 text-[#eff7a8] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#9c9d90]">
              Presented as academic coursework demonstrating foundational capability.
            </span>
            <button
              type="button"
              onClick={() => onDiscussProject(project.title)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eff7a8] text-[#11120f] text-sm font-semibold hover:bg-[#e5f18b] transition-colors cursor-pointer min-h-[42px]"
            >
              <span>Ask about this project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
