"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="mt-32 flex w-full flex-col items-center justify-center gap-10 px-5 sm:mt-36 sm:px-10 lg:mt-40 lg:flex-row lg:gap-0 lg:px-20 z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            Aspiring Full Stack Developer
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-4xl font-bold text-white max-w-[600px] w-auto h-auto sm:text-5xl xl:text-6xl"
        >
          <span>
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Magesh
            </span>{" "}
            — Building the future, one project at a time.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="my-5 max-w-[600px] text-base leading-relaxed text-gray-400 sm:text-lg"
        >
          I&apos;m an aspiring Full Stack Developer currently pursuing a BSc
          in Computer Science (3rd year) at Guru Nanak College, Chennai. I
          enjoy building modern, real-world web applications — from college
          and workforce management systems to fitness tracking apps — using
          React, TypeScript, Node.js and MongoDB.
        </motion.p>

        <motion.ul
          variants={slideInFromLeft(0.9)}
          className="flex flex-wrap gap-2"
          aria-label="What I build"
        >
          {[
            "Full-Stack Web Apps",
            "Role-Based Dashboards",
            "REST APIs & Authentication",
          ].map((item) => (
            <li
              key={item}
              className="rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 sm:text-[13px]"
            >
              {item}
            </li>
          ))}
        </motion.ul>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <a
            href="#projects"
            className="button-primary rounded-lg px-6 py-2.5 text-center text-white"
          >
            View My Projects
          </a>
          <a
            href="https://github.com/EMagesh1408"
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-lg border border-purple-500/60 px-6 py-2.5 text-center font-semibold text-white transition hover:bg-purple-500/20"
          >
            Visit My GitHub
          </a>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(1.1)}
          className="text-sm text-gray-500"
        >
          Based in Chennai, India · Open to learning and building new projects
        </motion.p>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src="/hero-bg.svg"
          alt="Developer workspace illustration"
          height={650}
          width={650}
          draggable={false}
          className="h-auto w-full max-w-[320px] select-none sm:max-w-[450px] lg:max-w-[650px]"
        />
      </motion.div>
    </motion.div>
  );
};
