import Link from "next/link";

import { FOOTER_DATA, SOCIALS } from "@/constants";

export const Footer = () => {
  return (
    <footer id="footer" className="w-full text-gray-300">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        {/* Brand */}
        <div className="flex flex-col items-center text-center">
          <p className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-2xl font-bold text-transparent">
            Magesh Kumar E
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-[15px]">
            Aspiring Full Stack Developer and BSc Computer Science student at
            Guru Nanak College, Chennai. I build modern, real-world web
            applications using React, TypeScript, Node.js, MongoDB and
            Supabase.
          </p>
          <div className="mt-5 flex items-center gap-4">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                key={name}
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 text-white transition hover:bg-purple-500/20"
              >
                <Icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
          {FOOTER_DATA.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="flex flex-col items-center sm:items-start"
            >
              <h3 className="text-base font-bold text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.data.map(({ icon: Icon, name, link }) => {
                  const isExternal = link.startsWith("http");
                  return (
                    <li key={`${column.title}-${name}`}>
                      <Link
                        href={link}
                        {...(isExternal
                          ? { target: "_blank", rel: "noreferrer noopener" }
                          : {})}
                        className="inline-flex items-center gap-2 text-[15px] text-gray-300 transition hover:text-white"
                      >
                        {Icon && (
                          <Icon className="h-[18px] w-[18px] shrink-0 text-purple-300" />
                        )}
                        <span className="break-all">{name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-purple-500/20 pt-6 text-center text-sm text-gray-400 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Magesh Kumar E. All rights
            reserved.
          </p>
          <p>Chennai, India · Built with Next.js, React &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
