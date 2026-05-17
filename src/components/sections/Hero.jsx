import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { Button } from "../ui/Button";
import { useState, useEffect } from "react";

const TYPING_TEXTS = [
  "Fullstack Enthusiast",
  "Problem Solver",
];

export function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentText = TYPING_TEXTS[textIndex];
      
      if (isDeleting) {
        setText(currentText.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % TYPING_TEXTS.length);
        }
      } else {
        setText(currentText.substring(0, text.length + 1));
        if (text.length === currentText.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, textIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 md:px-12 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 max-w-6xl mx-auto">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-6 inline-block"
            >
              <span className="glass px-4 py-2 rounded-full text-sm font-medium text-cyan-300 border border-cyan-500/30">
                Welcome to my portfolio
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-white">
              Hi, I'm <span className="text-gradient">Vemula Sailahith</span>
            </h1>

            <div className="h-[40px] md:h-[50px] mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-300">
                {text}
                <span className="animate-pulse text-cyan-500">|</span>
              </h2>
            </div>

            <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
              Motivated Computer Science student passionate about software development, problem solving, and building scalable applications.
            </p>

            <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4 mb-10">
              <Button variant="primary" size="lg" className="w-full sm:w-auto" asChild>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  Download Resume
                  <Download className="ml-2" size={20} />
                </a>
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto group" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
            </div>

            <div className="flex items-center justify-center md:justify-start space-x-4">
              {[
                { icon: Github, href: "https://github.com/vemulasailahith" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sailahith-vemula-b5a588377/" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0 flex items-center justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/40 to-teal-500/40 blur-2xl scale-110" />
              {/* Spinning border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-4px] rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #00F0FF, #00FF9D, #6366F1, #00F0FF)",
                  padding: "3px",
                  borderRadius: "9999px",
                }}
              />
              {/* Image container */}
              <div className="relative w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-darker">
                <img
                  src="/profile.webp"
                  alt="Vemula Sailahith"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/20 flex justify-center p-2">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-2 h-2 rounded-full bg-cyan-500"
          />
        </div>
      </motion.div>
    </section>
  );
}
