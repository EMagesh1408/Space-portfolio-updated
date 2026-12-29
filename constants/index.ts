import {
  RxGithubLogo,
  RxInstagramLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

export const SKILL_DATA = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Framer Motion",
    image: "framer.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Stripe",
    image: "stripe.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
] as const;

export const SOCIALS = [
  {
    name: "Instagram",
    icon: RxInstagramLogo,
    link: "https://www.instagram.com/actor_magesh1408?igsh=MWVxMnF4ZzduMG5jMA==",
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/EMagesh1408",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/magesh-kumar-e-b53377380?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "ts.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },

  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

export const PROJECTS = [
  {
    rank: "#1",
    title: "GNC NPTEL Tracking & Management System",
    description:
      "A college-level web application developed to simplify NPTEL course tracking and certificate management at Guru Nanak College. Staff, HODs and administrators manage student records, monitor course progress and verify certificates — with Admin, HOD and Staff dashboards, a separate student portal, Excel bulk student upload, department-based access control, analytics, report exports, activity logs and secure authentication.",
    image: "/projects/gnc-nptel.jpg",
    liveDemo: "https://gnc-nptel-tracking-system.vercel.app/",
    sourceCode: "https://github.com/EMagesh1408/Gnc-nptel-tracking-system",
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase (PostgreSQL)",
      "JWT",
      "Recharts",
    ],
  },
  {
    rank: "#2",
    title: "Workforce360",
    description:
      "A full-stack employee management application developed based on a real-world requirement. It helps organisations manage employees, attendance, leave requests, teams and daily work activities through role-based dashboards — Admin, Team Head and Employee — with attendance check-in/check-out, leave application and approval, work assignment and status tracking, CSV, Excel and PDF attendance reports, and secure role-based access.",
    image: "/projects/workforce360.jpg",
    liveDemo: "https://workforce360-beta.vercel.app",
    sourceCode: "https://github.com/EMagesh1408/Workforce360",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Tailwind CSS",
    ],
  },
  {
    rank: "#3",
    title: "Body Life Fitness Center",
    description:
      "A gym management and workout tracking system for a fitness centre — with JWT admin/member roles, live attendance check-in/check-out and a who's-inside view, and a smart weekly workout checklist where remaining exercises stay pending for the next session in the same week. Includes member profiles, daily/weekly/monthly attendance stats, permanent history and an admin panel for member management.",
    image: "/projects/body-life.jpg",
    liveDemo: "https://body-life-gym-website.vercel.app",
    sourceCode: "https://github.com/EMagesh1408/BodyLife-Fitness-Center",
    tech: [
      "React",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Connect With Me",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/EMagesh1408",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/magesh-kumar-e-b53377380?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
      {
        name: "Instagram",
        icon: RxInstagramLogo,
        link: "https://www.instagram.com/actor_magesh1408?igsh=MWVxMnF4ZzduMG5jMA==",
      },
    ],
  },
  {
    title: "Quick Links",
    data: [
      { name: "About Me", icon: null, link: "#about-me" },
      { name: "My Skills", icon: null, link: "#skills" },
      { name: "My Projects", icon: null, link: "#projects" },
      {
        name: "Portfolio Source Code",
        icon: null,
        link: "https://github.com/EMagesh1408/Space-portfolio-updated",
      },
    ],
  },
  {
    title: "My Projects",
    data: [
      {
        name: "#1 GNC NPTEL Tracking System",
        icon: null,
        link: "https://gnc-nptel-tracking-system.vercel.app/",
      },
      {
        name: "#2 Workforce360",
        icon: null,
        link: "https://workforce360-beta.vercel.app",
      },
      {
        name: "#3 Body Life Fitness Center",
        icon: null,
        link: "https://body-life-gym-website.vercel.app",
      },
    ],
  },
  {
    title: "Get in Touch",
    data: [
      {
        name: "magesshelango1408@gmail.com",
        icon: null,
        link: "mailto:magesshelango1408@gmail.com",
      },
      {
        name: "Guru Nanak College, Chennai",
        icon: null,
        link: "https://www.gurunanakcollege.edu.in",
      },
      {
        name: "All GitHub Repositories",
        icon: null,
        link: "https://github.com/EMagesh1408?tab=repositories",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "#about-me",
  },
  {
    title: "Skills",
    link: "#skills",
  },
  {
    title: "Projects",
    link: "#projects",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/EMagesh1408/Space-portfolio-updated",
};
