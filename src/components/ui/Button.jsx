import { forwardRef } from "react";
import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

const Button = forwardRef(({ className, variant = "primary", size = "md", asChild = false, children, ...props }, ref) => {
  const Comp = asChild ? motion.a : motion.button;
  
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-gradient-to-r from-cyan-400 to-teal-400 text-darker hover:from-cyan-300 hover:to-teal-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] font-semibold",
    secondary: "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 backdrop-blur-md",
    outline: "border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10",
    ghost: "text-gray-300 hover:text-cyan-400 hover:bg-white/5",
  };
  
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
    icon: "h-10 w-10",
  };
  
  return (
    <Comp
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </Comp>
  );
});

Button.displayName = "Button";

export { Button };
