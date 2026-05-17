import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Zap, Brain, TrendingUp, Target, Flame } from "lucide-react";

const strengths = [
  {
    title: "Disciplined Learner",
    description: "Consistent and focused approach to acquiring new skills.",
    icon: Target,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "Problem-Solving Mindset",
    description: "Strong ability to break down complex issues and find optimal solutions.",
    icon: Brain,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    title: "Self-Improvement",
    description: "Dedicated to continuous learning and consistent growth.",
    icon: TrendingUp,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    title: "Quick Learner",
    description: "Rapidly grasp new technologies and adapt to new codebases.",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    title: "Adaptable",
    description: "Flexible and resilient in the face of changing requirements and challenges.",
    icon: Flame,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
];

export function Strengths() {
  return (
    <section id="strengths" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="My Strengths" 
          subtitle="Core qualities that drive my professional growth and work ethic." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strengths.map((item, index) => (
            <GlassCard key={index} delay={index * 0.15} className="flex gap-4 items-start">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${item.bg}`}>
                <item.icon size={24} className={item.color} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
