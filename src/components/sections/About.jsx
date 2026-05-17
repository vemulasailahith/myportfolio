import { BookOpen, Code2, GraduationCap, Lightbulb } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

const timelineItems = [
  {
    year: "2024 - 2028",
    title: "B.Tech in Computer Science and Engineering",
    company: "Prasad V Potluri Siddhartha Institute of Technology",
    description: "CGPA: 9.43. Focusing on Software Engineering, Data Structures, and modern web technologies.",
    icon: GraduationCap,
  }
];

export function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading
          title="About Me"
          subtitle="A passionate developer dedicated to writing clean, efficient, and scalable code."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              Computer Science Engineering student with strong interest in software development, problem solving, and modern web technologies. Passionate about building real-world applications and continuously learning new technologies.
            </p>
            <div className="flex items-center gap-4 mt-8 bg-cyan-900/10 p-6 rounded-2xl border border-cyan-500/20">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0">
                <Lightbulb className="text-cyan-400" size={24} />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">My Philosophy</h4>
                <p className="text-sm text-gray-400">Write code that is read by humans, executed by machines, and scales with business needs.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[28px] top-4 bottom-4 w-px bg-linear-to-b from-cyan-500/50 via-teal-500/50 to-transparent"></div>

            <div className="space-y-8">
              {timelineItems.map((item, index) => (
                <GlassCard key={index} delay={index * 0.2} hover={false} className="pl-20 py-5">
                  <div className="absolute left-[-16px] top-6 w-12 h-12 rounded-full glass bg-darker flex items-center justify-center border border-cyan-500/30 z-10 shadow-[0_0_10px_rgba(0,240,255,0.3)]">
                    <item.icon size={20} className="text-cyan-400" />
                  </div>
                  <div className="mb-1 text-sm font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-teal-400 inline-block">
                    {item.year}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <div className="text-sm text-gray-400 font-medium mb-3">{item.company}</div>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
