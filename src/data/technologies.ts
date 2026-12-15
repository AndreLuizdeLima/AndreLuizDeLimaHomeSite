import { Code, Database, Palette, Terminal, type LucideIcon } from "lucide-react";

interface TechnologyBadge {
  name: string;
  src: string;
}

interface TechnologyGroup {
  title: string;
  icon: LucideIcon;
  badges: TechnologyBadge[];
}

export const technologyGroups: TechnologyGroup[] = [
  {
    title: "Front-end",
    icon: Code,
    badges: [
      {
        name: "HTML5",
        src: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
      },
      {
        name: "CSS3",
        src: "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white",
      },
      {
        name: "JavaScript",
        src: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white",
      },
      {
        name: "TypeScript",
        src: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white",
      },
      {
        name: "React",
        src: "https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB",
      },
      {
        name: "Vue.js",
        src: "https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D",
      },
      {
        name: "Vite",
        src: "https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white",
      },
      {
        name: "Tailwind CSS",
        src: "https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white",
      },
      {
        name: "Bootstrap",
        src: "https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white",
      },
      {
        name: "React Query",
        src: "https://img.shields.io/badge/React%20Query-%23FF4154.svg?style=for-the-badge&logo=react%20query&logoColor=white",
      },
      {
        name: "React Hook Form",
        src: "https://img.shields.io/badge/React%20Hook%20Form-%23EC5990.svg?style=for-the-badge&logo=reacthookform&logoColor=white",
      },
      {
        name: "Zod",
        src: "https://img.shields.io/badge/zod-%233068b7.svg?style=for-the-badge&logo=zod&logoColor=white",
      },
      {
        name: "Shadcn/UI",
        src: "https://img.shields.io/badge/shadcnui-%23000000.svg?style=for-the-badge&logo=shadcnui&logoColor=white",
      },
    ],
  },
  {
    title: "Back-end & dados",
    icon: Database,
    badges: [
      {
        name: "Node.js",
        src: "https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white",
      },
      {
        name: "NestJS",
        src: "https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white",
      },
      {
        name: "TypeORM",
        src: "https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white",
      },
      {
        name: "Java",
        src: "https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=black",
      },
      {
        name: "Python",
        src: "https://img.shields.io/badge/Python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
      },
      {
        name: "MySQL",
        src: "https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white",
      },
      {
        name: "PostgreSQL",
        src: "https://img.shields.io/badge/Postgres-316192?style=for-the-badge&logo=postgresql&logoColor=white",
      },
      {
        name: "Django",
        src: "https://img.shields.io/badge/django-%23092E20.svg?style=for-the-badge&logo=django&logoColor=white",
      },
      {
        name: "DuckDB",
        src: "https://img.shields.io/badge/duckdb-%23FFF000.svg?style=for-the-badge&logo=duckdb&logoColor=black",
      },
      {
        name: "MongoDB",
        src: "https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white",
      },
      {
        name: "Redis",
        src: "https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white",
      },
    ],
  },
  {
    title: "Ambiente & ferramentas",
    icon: Terminal,
    badges: [
      {
        name: "Git",
        src: "https://img.shields.io/badge/Git-F05033?style=for-the-badge&logo=git&logoColor=white",
      },
      {
        name: "GitHub Pages",
        src: "https://img.shields.io/badge/GitHub_Pages-121013?style=for-the-badge&logo=github&logoColor=white",
      },
      {
        name: "Docker",
        src: "https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white",
      },
      {
        name: "Linux",
        src: "https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black",
      },
      {
        name: "PowerShell",
        src: "https://img.shields.io/badge/PowerShell-5391FE?style=for-the-badge&logo=powershell&logoColor=white",
      },
      {
        name: "VS Code",
        src: "https://img.shields.io/badge/Visual_Studio_Code-0078D4?style=for-the-badge&logo=visual-studio-code&logoColor=white",
      },
      {
        name: "Markdown",
        src: "https://img.shields.io/badge/Markdown-000000?style=for-the-badge&logo=markdown&logoColor=white",
      },
      {
        name: "n8n",
        src: "https://img.shields.io/badge/n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=black",
      },
      {
        name: "Jenkins",
        src: "https://img.shields.io/badge/jenkins-%232C5263.svg?style=for-the-badge&logo=jenkins&logoColor=white",
      },
      {
        name: "Nginx",
        src: "https://img.shields.io/badge/nginx-%23009639.svg?style=for-the-badge&logo=nginx&logoColor=white",
      },
    ],
  },
  {
    title: "Design",
    icon: Palette,
    badges: [
      {
        name: "Figma",
        src: "https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white",
      },
      {
        name: "Photoshop",
        src: "https://img.shields.io/badge/Adobe_Photoshop-31A8FF?style=for-the-badge&logo=Adobe-Photoshop&logoColor=black",
      },
    ],
  },
];
