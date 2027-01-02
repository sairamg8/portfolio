import * as React from 'react';
import Link from 'next/link';
import { BsGithub } from 'react-icons/bs';
import { FiExternalLink } from 'react-icons/fi';

function ProjectCard({ project }) {
  const displayUrl = (url) => url.replace(/^https?:\/\//, '');

  return (
    <div className="from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37] w-full">
      <div className="flex flex-row">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
        <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
      </div>
      <div className="px-4 lg:px-8 py-3 lg:py-5 relative">
        <div className="flex flex-row space-x-1 lg:space-x-2 absolute top-1/2 -translate-y-1/2">
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-red-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-orange-400"></div>
          <div className="h-2 w-2 lg:h-3 lg:w-3 rounded-full bg-green-200"></div>
        </div>
        <p className="text-center ml-8 sm:ml-10 text-[#16f2b3] text-base lg:text-xl">
          {project.name}
        </p>
      </div>
      <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
        <code className="font-mono text-xs md:text-sm lg:text-base">
          <div className="blink">
            <span className="mr-2 text-pink-500">const</span>
            <span className="mr-2 text-white">project</span>
            <span className="mr-2 text-pink-500">=</span>
            <span className="text-gray-400">{'{'}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-amber-300">{project.name}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>

          <div className="ml-4 lg:ml-8 mr-2">
            <span className=" text-white">tools:</span>
            <span className="text-gray-400">{` ['`}</span>
            {project.tools.map((tag, i) => (
              <React.Fragment key={tag}>
                <span className="text-amber-300">{tag}</span>
                {project.tools?.length - 1 !== i && (
                  <span className="text-gray-400">{`', '`}</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-gray-400">{"'],"}</span>
          </div>
          <div>
            <span className="ml-4 lg:ml-8 mr-2 text-white">myRole:</span>
            <span className="text-gray-400">{`'`}</span>
            <span className="text-orange-400">{project.role}</span>
            <span className="text-gray-400">{`',`}</span>
          </div>
          <div className="ml-4 lg:ml-8 mr-2">
            <span className="mr-2 text-white">description:</span>
            <span className="text-gray-400">{"`"}</span>
            <span className="text-cyan-400">{project.description}</span>
            <span className="text-gray-400">{"`,"}</span>
          </div>
          {project.code && (
            <div className="ml-4 lg:ml-8 mr-2">
              <span className="mr-2 text-white">repository:</span>
              <span className="text-gray-400">{`'`}</span>
              <Link
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#16f2b3] underline decoration-[#16f2b3]/50 underline-offset-4 hover:text-pink-400 transition-colors"
              >
                {displayUrl(project.code)}
              </Link>
              <span className="text-gray-400">{`',`}</span>
            </div>
          )}
          {project.demo && (
            <div className="ml-4 lg:ml-8 mr-2">
              <span className="mr-2 text-white">demo:</span>
              <span className="text-gray-400">{`'`}</span>
              <Link
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#16f2b3] underline decoration-[#16f2b3]/50 underline-offset-4 hover:text-pink-400 transition-colors"
              >
                {displayUrl(project.demo)}
              </Link>
              <span className="text-gray-400">{`',`}</span>
            </div>
          )}
          <div>
            <span className="text-gray-400">{`};`}</span>
          </div>
        </code>

        {(project.code || project.demo) && (
          <div className="mt-5 flex flex-wrap items-center gap-3 pt-4 border-t border-indigo-900/60">
            {project.code && (
              <Link
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#16f2b3]/40 bg-[#1a1443]/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#16f2b3] hover:border-pink-500 hover:text-white transition-colors"
              >
                <BsGithub size={16} aria-hidden="true" />
                <span>View on GitHub</span>
                <FiExternalLink size={14} aria-hidden="true" />
              </Link>
            )}
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-[#1a1443]/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-white hover:border-pink-500 transition-colors"
              >
                <span>Live Demo</span>
                <FiExternalLink size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
