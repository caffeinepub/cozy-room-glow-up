import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface ProductCardProps {
  image: string;
  emoji: string;
  description: string;
  index?: number;
}

export default function ProductCard({
  image,
  emoji,
  description,
  index = 0,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className="group relative bg-card rounded-[24px] overflow-hidden shadow-soft glow-warm transition-smooth hover:glow-warm-hover hover:shadow-elevated"
      data-ocid="product-card"
    >
      {/* Product image */}
      <div className="relative w-full aspect-square overflow-hidden">
        <img
          src={image}
          alt={description}
          className="w-full h-full object-cover transition-smooth group-hover:scale-105"
          loading="lazy"
        />
        {/* Soft warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent" />
        {/* Emoji badge */}
        <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center text-lg shadow-soft">
          {emoji}
        </div>
      </div>

      {/* Card content */}
      <div className="px-4 pt-3 pb-4 flex flex-col gap-3">
        <p className="font-body text-sm leading-snug text-foreground">
          {description}
        </p>
        <Button
          variant="default"
          size="sm"
          className="w-full rounded-full font-body font-semibold text-sm bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-smooth shadow-soft"
          data-ocid="product-shop-btn"
          onClick={() => {}}
        >
          Shop Now ✨
        </Button>
      </div>
    </motion.div>
  );
}
