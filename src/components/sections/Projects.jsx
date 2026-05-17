import { ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";

const projects = [
  {
    title: "Predictive Supply Chain Routing System",
    description: "Features Route optimization, Logistics management, Predictive analysis, and Delivery planning.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c50a41?w=800&q=80",
    tech: ["Python", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "#",
    live: "#",
  },
  {
    title: "Pharmacy Automation System",
    description: "Features Medicine inventory management, Expiry date tracking, and Database integration.",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80",
    tech: ["Python", "MySQL"],
    github: "#",
    live: "#",
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of my recent work and personal experiments." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <GlassCard key={index} delay={index * 0.2} className="p-0 overflow-hidden flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] to-transparent z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow z-20 relative">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/10">
                  <Button variant="ghost" size="sm" asChild className="px-0 hover:bg-transparent hover:text-cyan-400">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github size={18} className="mr-2" /> Code
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm" asChild className="px-0 hover:bg-transparent hover:text-teal-400">
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <ExternalLink size={18} className="mr-2" /> Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
