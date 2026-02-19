const items = [
  "React", "Next.js", "Node.js", "Go", "Python", "Flutter", "React Native",
  "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "TypeScript",
  "Figma", "Framer", "Three.js", "GraphQL", "Redis", "Terraform",
];

export default function Marquee() {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="border-y border-white/5 bg-[#0E0E14] py-4 overflow-hidden">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {repeated.map((item, i) => (
            <span key={i} className="flex items-center gap-6 mx-6">
              <span className="font-mono text-xs tracking-widest uppercase text-white/40">
                {item}
              </span>
              <span className="text-[#C6FF00]/30 text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
