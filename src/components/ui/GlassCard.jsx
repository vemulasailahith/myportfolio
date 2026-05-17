import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export function GlassCard({ children, className, delay = 0, hover = true, overflow = "hidden", ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={cn(
        "glass rounded-2xl p-6 relative group",
        overflow === "hidden" ? "overflow-hidden" : "overflow-visible",
        hover && "hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.12)] transition-all duration-300",
        className
      )}
      {...props}
    >
      {/* Subtle gradient overlay on hover */}
      {hover && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}
      {/* Use 'contents' so this wrapper is invisible to flex/grid layout */}
      <div className="contents">{children}</div>
    </motion.div>
  );
}
