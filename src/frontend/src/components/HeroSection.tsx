import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function HeroSection() {
  const handleScroll = () => {
    const el = document.getElementById("lighting");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden"
      data-ocid="hero-section"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-cozy-bedroom.dim_800x600.jpg"
          alt="Cozy aesthetic bedroom"
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        {/* Warm gradient overlay — darkens bottom for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/95 via-card/40 to-transparent" />
        {/* Top fade for brand breathing room */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/60 to-transparent" />
      </div>

      {/* Content — floats above the image */}
      <div className="relative z-10 px-5 pb-12 pt-16 flex flex-col items-start gap-4">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="px-3 py-1 rounded-full bg-card/70 backdrop-blur-sm border border-border/60 shadow-soft"
        >
          <span className="font-body text-xs text-muted-foreground tracking-wide">
            Everything in this room is linked below 👇
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="font-display text-[2.4rem] leading-[1.1] font-semibold text-foreground"
        >
          Your Room
          <br />
          Glow-Up
          <br />
          Starts Here ✨
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-body text-base text-foreground/80 leading-relaxed max-w-[280px]"
        >
          Everything you need to turn your room into a cozy aesthetic space
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Button
            onClick={handleScroll}
            className="rounded-full px-7 py-5 font-body font-semibold text-base bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-smooth shadow-elevated glow-warm hover:glow-warm-hover"
            data-ocid="hero-cta"
          >
            Shop the Room ✨
          </Button>
        </motion.div>
      </div>

      {/* Subtle bottom indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10 flex justify-center pb-6"
      >
        <div className="flex flex-col items-center gap-1 opacity-60">
          <div className="w-px h-8 bg-foreground/30 rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
