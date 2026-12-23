import ProjectCard, { ProjectItem } from "../components/ProjectCard";

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "the-summaries",
    title: "The Summaries Dashboard",
    image: "/projects/the_sum.png", // public/projects/ folder mein image rakhein
    liveUrl: "https://the-summaries.vercel.app",
    tag: "MERN Stack",
  },
  {
    id: "prsonal-portfolio",
    title: "Portfolio Website",
    image: "/projects/the_port.png",
    liveUrl: "https://the-shivam-maurya.vercel.app",
    tag: "Next JS • Motion",
  },
  {
    id: "iwish",
    title: "iWish",
    image: "/projects/iwish.png",
    liveUrl: "https://iwish-one.vercel.app",
    tag: "Next JS • HTML5 Canvas",
  },
  {
    id: "lok",
    title: "LOK",
    image: "/projects/lok.png",
    liveUrl: "https://the-lok.vercel.app",
    tag: "Next JS • Tailwind CSS",
  },
  // Future mein naya project add karne ke liye bas yahan ek object paste karein
];

export default function Projects() {
  return (
    <section id="works" className="mx-auto max-w-6xl px-6 py-24">
      {/* Section Header */}
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          Selected Work
        </p>
        <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Featured Projects
        </h2>
      </div>

      {/* 2-Column Grid (Images ko clean aur bada dikhane ke liye best hai) */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS_DATA.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}