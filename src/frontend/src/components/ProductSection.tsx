import { motion } from "motion/react";
import ProductCard from "./ProductCard";

interface Product {
  image: string;
  emoji: string;
  description: string;
}

interface ProductSectionProps {
  id: string;
  title: string;
  products: Product[];
  alternate?: boolean;
}

export default function ProductSection({
  id,
  title,
  products,
  alternate = false,
}: ProductSectionProps) {
  return (
    <section
      id={id}
      className={`w-full px-4 py-10 ${alternate ? "bg-muted/40" : "bg-background"}`}
      data-ocid={`section-${id}`}
    >
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="font-display text-2xl font-semibold text-foreground mb-6 text-center leading-tight"
      >
        {title}
      </motion.h2>

      <div className="grid grid-cols-1 gap-5">
        {products.map((product, i) => (
          <ProductCard
            key={product.description}
            image={product.image}
            emoji={product.emoji}
            description={product.description}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
