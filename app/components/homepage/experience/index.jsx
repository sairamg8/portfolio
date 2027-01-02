import { experiences } from "@/utils/data/experience";
import Image from "next/image";
import { BsPersonWorkspace } from "react-icons/bs";
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";

function Experience() {
  return (
    <div
      id="experience"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex  items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Experience
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-full flex items-center justify-center lg:sticky lg:top-24">
              <AnimationLottie animation="code" />
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {experiences.map((experience) => (
                <GlowCard
                  key={experience.id}
                  identifier={`experience-${experience.id}`}
                >
                  <div className="p-3 relative">
                    <Image
                      src="/blur-23.svg"
                      alt="Hero"
                      width={1080}
                      height={200}
                      className="absolute bottom-0 opacity-80"
                    />
                    <div className="flex justify-center">
                      <p className="text-xs sm:text-sm text-[#16f2b3]">
                        {experience.duration}
                      </p>
                    </div>
                    <div className="flex items-start gap-x-6 sm:gap-x-8 px-3 py-5">
                      <div className="text-violet-500 flex-shrink-0 mt-1 transition-all duration-300 hover:scale-125">
                        <BsPersonWorkspace size={36} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-base sm:text-xl mb-1 font-medium uppercase">
                          {experience.title}
                        </p>
                        <p className="text-sm sm:text-base text-white">
                          {experience.company}
                          {experience.location ? (
                            <span className="text-[#8b98a5]"> · {experience.location}</span>
                          ) : null}
                        </p>
                        {experience.projects?.length > 0 && (
                          <div className="mt-3 space-y-3">
                            {experience.projects.map((project) => (
                              <div key={project.name}>
                                <p className="text-xs sm:text-sm font-medium text-pink-400">
                                  {project.name}
                                </p>
                                <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs sm:text-sm text-[#d3d8e8]">
                                  {project.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                        {experience.summary && (
                          <p className="mt-3 text-xs sm:text-sm text-[#d3d8e8]">
                            {experience.summary}
                          </p>
                        )}
                        {experience.tech?.length > 0 && (
                          <p className="mt-3 text-xs sm:text-sm text-[#16f2b3]">
                            {experience.tech.join(" · ")}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
