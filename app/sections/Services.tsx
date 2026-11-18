import ServiceCard, { ServiceItem } from "../components/ServiceCard";

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web-development",
    title: "Full-Stack Web Development",
    description:
      "Fast, SEO-friendly, and scalable web applications built with Next.js, React, and modern cloud architecture.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "app-development",
    title: "Cross-Platform App Development",
    description:
      "Smooth, responsive mobile applications engineered for Android and iOS with clean native-like performance.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    id: "api-backend",
    title: "APIs & Backend Integration",
    description:
      "Secure REST APIs, database modeling, authentication flows, and third-party service integrations that scale reliably.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <line x1="6" y1="7" x2="6.01" y2="7" />
        <line x1="6" y1="17" x2="6.01" y2="17" />
      </svg>
    ),
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Interactive Design",
    description:
      "Minimalist dark-mode interfaces, design systems, and fluid micro-interactions crafted for clarity and user focus.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      {/* Section Header */}
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          What I Do
        </p>
        <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Services & Solutions
        </h2>
      </div>

      {/* 2x2 Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SERVICES_DATA.map((service, idx) => (
          <ServiceCard key={service.id} service={service} index={idx} />
        ))}
      </div>
    </section>
  );
}