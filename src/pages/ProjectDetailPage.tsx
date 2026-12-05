import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { ArrowLeft, ArrowUpRight, Play, Image as ImageIcon, Layers, X, Maximize2, FileText, Download } from 'lucide-react';
import { ProjectMockup } from '../components/ProjectMockup';

type MediaTab = 'screenshots' | 'video' | 'whitepaper' | 'architecture';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projectsData.find((p) => p.id === id || (id === 'llm-rag-system' && p.id === 'mastering-llms'));

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const hasScreenshots = Boolean(project.screenshots && project.screenshots.length > 0);
  const hasVideo = Boolean(project.demoVideo);
  const defaultTab: MediaTab = hasScreenshots ? 'screenshots' : (hasVideo ? 'video' : 'architecture');

  const [activeTab, setActiveTab] = useState<MediaTab>(defaultTab);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveTab(defaultTab);
    setSelectedIdx(0);
    setLightboxOpen(false);
  }, [id, defaultTab]);

  const currentShot = hasScreenshots ? project.screenshots![selectedIdx] || project.screenshots![0] : null;

  return (
    <div className="space-y-10">
      {/* Back link */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-navy dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Title & Executive Summary Header */}
      <div className="border-b border-dashed border-zinc-200 dark:border-zinc-800 pb-6 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
          <span className="capitalize">{project.category.replace('_', ' / ')}</span>
          <span className="px-2.5 py-0.5 rounded-full border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50">
            {project.statusLabel || (project.status === 'in_progress' ? 'In Progress' : (project.period || 'Completed'))}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-zinc-900 dark:text-zinc-50 font-normal">
          {project.title}
        </h1>

        <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400">
          {project.tagline}
        </p>

        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed pt-1">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:border-navy dark:hover:border-blue-400 transition-colors"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
            >
              <span>Live / Releases</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.whitepaperUrl && (
            <a
              href={project.whitepaperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-dashed border-blue-400/60 dark:border-blue-500/50 bg-blue-50/70 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Technical Whitepaper (PDF)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Product Media Showcase (Screenshots / Demo Video / Interactive Architecture) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
            Product Showcase & Demo
          </h2>
          <div className="flex items-center gap-1.5 text-xs font-mono">
            {hasScreenshots && (
              <button
                onClick={() => setActiveTab('screenshots')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  activeTab === 'screenshots'
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-medium'
                    : 'bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <ImageIcon className="w-3 h-3" />
                <span>Screenshots ({project.screenshots!.length})</span>
              </button>
            )}
            {hasVideo && (
              <button
                onClick={() => setActiveTab('video')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  activeTab === 'video'
                    ? 'bg-emerald-600 text-white font-medium'
                    : 'bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Demo Video</span>
              </button>
            )}
            {project.whitepaperUrl && (
              <button
                onClick={() => setActiveTab('whitepaper')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  activeTab === 'whitepaper'
                    ? 'bg-blue-600 text-white font-medium'
                    : 'bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>Whitepaper</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('architecture')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                activeTab === 'architecture'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-medium'
                  : 'bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>Architecture Preview</span>
            </button>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-950 shadow-sm">
          {activeTab === 'screenshots' && currentShot && (
            <div>
              <div className="relative group cursor-pointer" onClick={() => setLightboxOpen(true)}>
                <img
                  src={currentShot.url}
                  alt={currentShot.caption}
                  className="w-full max-h-[520px] object-contain mx-auto bg-zinc-950"
                />
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/75 text-white text-[11px] font-mono inline-flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" />
                  <span>Click to enlarge</span>
                </div>
              </div>
              <div className="px-4 py-2.5 bg-zinc-900/90 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-mono text-zinc-300">{currentShot.caption}</span>
                {project.screenshots!.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto py-1">
                    {project.screenshots!.map((shot, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedIdx(idx)}
                        className={`w-14 h-9 rounded overflow-hidden border-2 transition-all shrink-0 ${
                          idx === selectedIdx
                            ? 'border-emerald-400 opacity-100'
                            : 'border-zinc-700 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={shot.url} alt={shot.caption} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'video' && project.demoVideo && (
            <div className="bg-black">
              <video
                src={project.demoVideo}
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[520px] mx-auto"
              />
            </div>
          )}

          {activeTab === 'whitepaper' && project.whitepaperUrl && (
            <div>
              <div className="px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-zinc-300 inline-flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-blue-400" />
                  <span>{project.title} — Technical Whitepaper</span>
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={project.whitepaperUrl}
                    download
                    className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={project.whitepaperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>Open in New Tab</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <iframe
                src={project.whitepaperUrl}
                title={`${project.title} Technical Whitepaper`}
                className="w-full h-[560px] bg-white"
              />
            </div>
          )}

          {activeTab === 'architecture' && (
            <ProjectMockup projectId={project.id} />
          )}
        </div>
      </section>

      {/* Key Metrics Strip */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/60 p-3.5 rounded-lg"
            >
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {m.label}
              </div>
              <div className="text-sm sm:text-base font-serif font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
                {m.value}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Technologies */}
      <section className="space-y-2">
        <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">
          Stack & Technologies
        </h2>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-xs font-mono px-2.5 py-1 rounded border border-dotted border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 bg-white/70 dark:bg-zinc-900/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Problem & How We Solved It */}
      <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
          Problem & How We Solved It
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <div className="border border-dashed border-amber-300/60 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/10 p-4 rounded-lg">
            <span className="font-semibold text-amber-700 dark:text-amber-400 font-mono text-xs block mb-1.5">
              THE PROBLEM
            </span>
            <span>{project.problem}</span>
          </div>
          <div className="border border-dashed border-emerald-300/60 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/10 p-4 rounded-lg">
            <span className="font-semibold text-emerald-700 dark:text-emerald-400 font-mono text-xs block mb-1.5">
              HOW WE SOLVED IT
            </span>
            <span>{project.solution}</span>
          </div>
        </div>
        <div className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/50 p-4 rounded-lg text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100 font-mono text-xs block mb-1">
            MY ENGINEERING ROLE
          </span>
          <span>{project.myRole}</span>
        </div>
      </section>

      {/* Architecture Flow */}
      {project.architectureFlow && project.architectureFlow.length > 0 && (
        <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-3">
          <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
            System Architecture
          </h2>
          <div className="space-y-2 text-xs">
            {project.architectureFlow.map((step, idx) => (
              <div
                key={idx}
                className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/50 p-3.5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <span className="font-mono text-zinc-400 dark:text-zinc-500 mr-2">[{idx + 1}]</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{step.title}</span>
                  <span className="text-zinc-400 dark:text-zinc-600 mx-1.5">—</span>
                  <span className="text-zinc-600 dark:text-zinc-400">{step.description}</span>
                </div>
                {step.badge && (
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 shrink-0 self-start sm:self-center border border-dotted border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 px-2 py-0.5 rounded">
                    {step.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Engineering Decisions */}
      {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
        <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-3">
          <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
            Engineering Decisions
          </h2>
          <div className="space-y-3 text-xs leading-relaxed">
            {project.engineeringDecisions.map((dec, idx) => (
              <div
                key={idx}
                className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/50 p-4 rounded-lg"
              >
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 font-serif text-sm mb-1">
                  {dec.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">{dec.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Challenges & Resolutions */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-3">
          <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
            Challenges & Resolutions
          </h2>
          <div className="space-y-3 text-xs leading-relaxed">
            {project.challenges.map((item, idx) => (
              <div
                key={idx}
                className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/50 p-4 rounded-lg space-y-2"
              >
                <div>
                  <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 mr-1.5">
                    Challenge:
                  </span>
                  <span className="text-zinc-700 dark:text-zinc-300">{item.challenge}</span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 mr-1.5">
                    Resolution:
                  </span>
                  <span className="text-zinc-600 dark:text-zinc-400">{item.resolution}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Takeaways */}
      {project.whatILearned && project.whatILearned.length > 0 && (
        <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-2">
          <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
            Key Takeaways
          </h2>
          <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-1">
            {project.whatILearned.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-zinc-400 dark:text-zinc-500 mt-0.5">→</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Verified Facts */}
      {project.verifiedFacts && project.verifiedFacts.length > 0 && (
        <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6">
          <div className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#18191e]/40 p-4 rounded-lg space-y-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Verified Scope & Deliverables
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              {project.verifiedFacts.map((fact, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Detailed Project Information & Technical Specifications */}
      <section className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-serif italic text-zinc-900 dark:text-zinc-100">
          Detailed Project Information
        </h2>

        <div className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-[#18191e]/50 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-zinc-200 dark:divide-zinc-800">
            <div className="p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-zinc-500 dark:text-zinc-400">Domain</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100 capitalize">
                  {project.category.replace('_', ' / ')}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-zinc-500 dark:text-zinc-400">Status</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                  {project.statusLabel}
                </span>
              </div>
              {project.period && (
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-zinc-500 dark:text-zinc-400">Timeline</span>
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                    {project.period}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-zinc-500 dark:text-zinc-400">Media Assets</span>
                <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                  {project.screenshots ? `${project.screenshots.length} Screenshots` : 'Architecture Mockup'}
                  {project.demoVideo ? ' · Demo Video' : ''}
                  {project.whitepaperUrl ? ' · Technical Whitepaper' : ''}
                </span>
              </div>
            </div>

            <div className="p-4 space-y-2.5 text-xs">
              <div className="font-mono text-zinc-500 dark:text-zinc-400">Executive Overview</div>
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 font-mono">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-navy dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    <span>Source Repository</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
                  >
                    <span>Live / Releases</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.whitepaperUrl && (
                  <a
                    href={project.whitepaperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                  >
                    <span>Technical Whitepaper</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  <span>All Projects →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && currentShot && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-5xl w-full space-y-3" onClick={(e) => e.stopPropagation()}>
            <img src={currentShot.url} alt={currentShot.caption} className="w-full max-h-[82vh] object-contain rounded-lg" />
            <p className="text-center text-xs font-mono text-zinc-300">{currentShot.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};
