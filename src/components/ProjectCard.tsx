import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, Image as ImageIcon, FileText } from 'lucide-react';
import { Project } from '../types';
import { ProjectMockup } from './ProjectMockup';
import { GithubIcon } from './icons';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <article className="border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-[#18191e]/70 hover:bg-white dark:hover:bg-[#18191e] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between group shadow-sm hover:shadow-md">
      {/* Top Visual Preview: Real Product Screenshot or Architecture Mockup */}
      <Link to={`/projects/${project.id}`} className="block relative overflow-hidden aspect-[16/10] bg-zinc-950 border-b border-dashed border-zinc-200 dark:border-zinc-800">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={`${project.title} preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectMockup
            projectId={project.id}
            className="h-full transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}

        {/* Media Badges */}
        {(project.demoVideo || (project.screenshots && project.screenshots.length > 0)) && (
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
            {project.demoVideo && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-black/75 text-emerald-400 border border-emerald-500/40 backdrop-blur-sm">
                <Play className="w-2.5 h-2.5 fill-current" />
                <span>Demo Video</span>
              </span>
            )}
            {project.screenshots && project.screenshots.length > 1 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-black/75 text-zinc-200 border border-white/15 backdrop-blur-sm">
                <ImageIcon className="w-2.5 h-2.5" />
                <span>{project.screenshots.length}</span>
              </span>
            )}
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-4 sm:p-5 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Header & Status */}
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-serif tracking-tight text-zinc-900 dark:text-zinc-100 group-hover:text-navy dark:group-hover:text-blue-400 transition-colors">
              <Link to={`/projects/${project.id}`} className="flex items-center gap-1.5">
                <span>{project.title}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-navy dark:text-blue-400" />
              </Link>
            </h3>

            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900/50 shrink-0">
              {project.statusLabel || (project.status === 'in_progress' ? '• In Progress' : '• Verified')}
            </span>
          </div>

          <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed line-clamp-2">
            {project.tagline}
          </p>

          {/* Concise Problem & Solution Breakdown */}
          <div className="space-y-1.5 pt-1 text-[11px] leading-relaxed">
            <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2">
              <span className="font-mono font-semibold text-amber-600 dark:text-amber-400 mr-1">Problem:</span>
              {project.problem}
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2">
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 mr-1">Solution:</span>
              {project.solution}
            </p>
          </div>
        </div>

        {/* Tech Pills & Actions */}
        <div className="pt-3 border-t border-dashed border-zinc-100 dark:border-zinc-800/80 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded border border-dotted border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 bg-zinc-50/80 dark:bg-zinc-900/50"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 text-zinc-400 dark:text-zinc-500">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <Link
              to={`/projects/${project.id}`}
              className="text-navy dark:text-blue-400 hover:text-navy-hover dark:hover:text-blue-300 font-mono text-[11px] underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-navy dark:hover:decoration-blue-400 transition-colors"
            >
              Full Case Study & Media →
            </Link>

            <div className="flex items-center gap-3">
              {project.whitepaperUrl && (
                <a
                  href={project.whitepaperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors font-mono text-[11px]"
                  title="Technical Whitepaper (PDF)"
                >
                  <FileText className="w-3 h-3" />
                  <span>Whitepaper</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors font-mono text-[11px]"
                >
                  <span>Live</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-navy dark:hover:text-blue-400 transition-colors font-mono text-[11px]"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
