import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex w-full flex-col items-center justify-center py-16 sm:py-20"
    >
      <h2 className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text py-8 text-center text-[32px] font-semibold text-transparent sm:py-12 sm:text-[40px]">
        My Projects
      </h2>
      <div className="grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:gap-8 lg:px-10">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            rank={project.rank}
            title={project.title}
            description={project.description}
            liveDemo={project.liveDemo}
            sourceCode={project.sourceCode}
            tech={project.tech}
            className={
              index === PROJECTS.length - 1
                ? "sm:col-span-2 lg:col-span-1"
                : ""
            }
          />
        ))}
      </div>
    </section>
  );
};
