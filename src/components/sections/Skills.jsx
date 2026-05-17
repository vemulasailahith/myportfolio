import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "C", "JavaScript"],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "JDBC"],
  },
  {
    title: "Database",
    skills: ["MySQL"],
  },
  {
    title: "Core Subjects",
    skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems"],
  },
  {
    title: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Soft Skills",
    skills: ["Problem Solving", "Team Collaboration", "Continuous Learning", "Adaptability", "Communication"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="Technical Skills"
          subtitle="My toolbox for building robust and scalable applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <GlassCard key={index} delay={0.1 + index * 0.1} hover={false} className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-sm font-medium px-3 py-1.5 bg-cyan-500/10 text-cyan-300 rounded-lg border border-cyan-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
