import HeroSection from "@/components/HeroSection";
import ProductSection from "@/components/ProductSection";

const lightingProducts = [
  {
    image: "/assets/generated/product-glow-lamp.dim_400x400.jpg",
    emoji: "🌙",
    description: "This glow makes your room feel unreal 🌙",
  },
  {
    image: "/assets/generated/product-fairy-lights.dim_400x400.jpg",
    emoji: "✨",
    description: "Soft fairy lights for cozy nights ✨",
  },
  {
    image: "/assets/generated/product-sunset-lamp.dim_400x400.jpg",
    emoji: "🌅",
    description: "The sunset lamp everyone is obsessed with 🌅",
  },
];

const comfortProducts = [
  {
    image: "/assets/generated/product-cloud-blanket.dim_400x400.jpg",
    emoji: "☁️",
    description: "The blanket that feels like a cloud ☁️",
  },
  {
    image: "/assets/generated/product-aesthetic-bedsheet.dim_400x400.jpg",
    emoji: "🛏️",
    description: "Aesthetic bedsheet that upgrades your whole room",
  },
  {
    image: "/assets/generated/product-pillows.dim_400x400.jpg",
    emoji: "💕",
    description: "Pillows that make your bed look Pinterest-worthy",
  },
];

const finalTouchesProducts = [
  {
    image: "/assets/generated/product-tiny-plant.dim_400x400.jpg",
    emoji: "🌿",
    description: "This tiny plant makes your room feel alive",
  },
  {
    image: "/assets/generated/product-wall-decor.dim_400x400.jpg",
    emoji: "🖼️",
    description: "Wall decor that pulls everything together",
  },
  {
    image: "/assets/generated/product-minimal-accessories.dim_400x400.jpg",
    emoji: "🕯️",
    description: "Minimal accessories for that clean aesthetic",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />

      <ProductSection
        id="lighting"
        title="Lighting That Changes Everything ✨"
        products={lightingProducts}
        alternate={false}
      />

      <ProductSection
        id="comfort"
        title="Comfort & Vibe 🛏️"
        products={comfortProducts}
        alternate={true}
      />

      <ProductSection
        id="final-touches"
        title="Final Touches 🌿"
        products={finalTouchesProducts}
        alternate={false}
      />
    </div>
  );
}
