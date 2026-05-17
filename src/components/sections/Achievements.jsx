import { Trophy, Award, Star, Code } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

const achievements = [
  {
    title: "Adobe India Hackathon 2025",
    organization: "Hackathon Participant",
    description: "Participated in the prestigious Adobe India Hackathon, tackling complex problem statements.",
    icon: Code,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    title: "Web Development Bootcamp",
    organization: "DevTown",
    description: "Successfully completed an intensive Web Development Bootcamp, mastering modern web technologies.",
    icon: Award,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    title: "Python Certifications",
    organization: "Various Platforms",
    description: "Earned Python Essentials 1 & 2, Basics of Python, and Python Foundation Certifications.",
    icon: Trophy,
    color: "text-teal-400",
    bg: "bg-teal-400/10",
  },
  {
    title: "Problem Solving Using C",
    organization: "Certification",
    description: "Certified in Problem Solving using C and also hold a STEP English Proficiency Certification.",
    icon: Star,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Achievements & Certifications" 
          subtitle="Milestones and recognitions throughout my journey." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item, index) => (
            <GlassCard key={index} delay={index * 0.15} className="flex gap-6 items-start">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
                <item.icon size={28} className={item.color} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                <div className="text-sm font-medium text-cyan-400 mb-3">{item.organization}</div>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
