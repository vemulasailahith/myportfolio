import { Heart } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { cn } from "../../utils/cn";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 glass border-t border-white/10 pt-16 pb-8 mt-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="text-2xl font-bold text-white tracking-tighter">
            Dev<span className="text-gradient">Portfolio</span>
          </div>

          <div className="flex space-x-6">
            {[
              { icon: Github, href: "https://github.com/vemulasailahith" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/sailahith-vemula-b5a588377/" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors hover:scale-110 transform duration-200"
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} Software Developer. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with React & Tailwind <Heart size={14} className="text-cyan-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
