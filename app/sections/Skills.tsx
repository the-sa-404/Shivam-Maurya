import SkillCard, { SkillCategory } from "../components/SkillCard";

const SKILLS_DATA: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "UI Engineering & Motion",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Lenis",
      "HTML5 / CSS3",
      "JavaScript",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "APIs, Databases & Auth",
    skills: [
      "Node.js",
      "Python",
      "SQL / PostgreSQL",
      "MongoDb",
      "Supabase",
      "REST APIs",
      "Web3Forms",
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Deployment & Design",
    skills: [
      "Git & GitHub",
      "Vercel",
      "Netlify",
      "Figma",
      "VS Code",
      "Postman",
    ],
  },
];

export default function Skills() {
    return (
      <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
            Tech Stack
          </p>
          <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Skills & Technologies
          </h2>
        </div>
  
        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILLS_DATA.map((item, idx) => (
            <SkillCard key={item.id} category={item} index={idx} />
          ))}
        </div>
      </section>
    );
}