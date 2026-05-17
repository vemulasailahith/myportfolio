import { Code2, Terminal, Code, Award, Target } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";

const profiles = [
  {
    name: "LeetCode",
    description: "Solving algorithmic challenges",
    url: "#",
    icon: Code2,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20"
  },
  {
    name: "HackerRank",
    description: "Practicing coding and algorithms",
    url: "#",
    icon: Terminal,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/20"
  },
  {
    name: "CodeChef",
    description: "Competitive programming contests",
    url: "#",
    icon: Award,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20"
  },
  {
    name: "GitHub",
    description: "Open source contributions",
    url: "https://github.com/vemulasailahith",
    icon: Github,
    color: "text-white",
    bg: "bg-white/10",
    border: "border-white/20"
  },
  {
    name: "LinkedIn",
    description: "Professional network",
    url: "https://www.linkedin.com/in/sailahith-vemula-b5a588377/",
    icon: Linkedin,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20"
  }
];

export function CodingProfiles() {
  return (
    <section id="profiles" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Coding Profiles" 
          subtitle="My activity across various competitive programming and development platforms." 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {profiles.map((profile, index) => (
            <a key={index} href={profile.url} target="_blank" rel="noreferrer" className="block group">
              <GlassCard delay={index * 0.1} className={`h-full border transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] ${profile.border}`}>
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${profile.bg}`}>
                    <profile.icon size={32} className={profile.color} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{profile.name}</h3>
                  <p className="text-sm text-gray-400">{profile.description}</p>
                </div>
              </GlassCard>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
