"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger" | "whatsapp";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", loading, className, children, disabled, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-sans font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B1628] disabled:opacity-50 disabled:cursor-not-allowed rounded-sm";

    const variants = {
      primary:
        "bg-[#C9A84C] text-[#0B1628] hover:bg-[#E8C97A] focus:ring-[#C9A84C] shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]",
      outline:
        "border border-[#C9A84C] text-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)] focus:ring-[#C9A84C]",
      ghost:
        "text-[#C9A84C] hover:bg-[rgba(201,168,76,0.08)] focus:ring-[#C9A84C]",
      danger:
        "bg-[#E74C3C] text-white hover:bg-red-500 focus:ring-red-400",
      whatsapp:
        "bg-[#25D366] text-white hover:bg-green-400 focus:ring-green-400 shadow-lg",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base tracking-wide",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...(props as any)}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : null}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
