import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  rank: string;
  title: string;
  description: string;
  liveDemo: string;
  sourceCode: string;
  tech: readonly string[];
  className?: string;
};

export const ProjectCard = ({
  src,
  rank,
  title,
  description,
  liveDemo,
  sourceCode,
  tech,
  className = "",
}: ProjectCardProps) => {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-xl border border-[#2A0E61] bg-[#030014]/60 shadow-lg ${className}`}
    >
      <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden">
        <Image
          src={src}
          alt={title}
          width={1280}
          height={640}
          className="h-full w-full object-cover object-top"
        />
        <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-3 py-1 text-sm font-bold text-white shadow-lg">
          {rank}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
          {description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-purple-500/40 bg-purple-500/10 px-2.5 py-1 text-[11px] font-medium text-purple-200"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <Link
            href={liveDemo}
            target="_blank"
            rel="noreferrer noopener"
            className="flex-1 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90"
          >
            Live Demo
          </Link>
          <Link
            href={sourceCode}
            target="_blank"
            rel="noreferrer noopener"
            className="flex-1 rounded-lg border border-purple-500/60 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-purple-500/20"
          >
            Source Code
          </Link>
        </div>
      </div>
    </article>
  );
};
