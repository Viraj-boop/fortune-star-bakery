import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import eggTarts from "@/assets/egg-tarts.jpg";
import porkBuns from "@/assets/pork-buns.jpg";
import fruitCake from "@/assets/fruit-cake.jpg";
import pineappleBuns from "@/assets/pineapple-buns.jpg";

const slides = [
  { src: eggTarts, alt: "Golden Taiwanese egg tarts freshly baked" },
  { src: porkBuns, alt: "Steamed pork buns with savory filling" },
  { src: fruitCake, alt: "Fresh fruit birthday cake with whipped cream" },
  { src: pineappleBuns, alt: "Crispy pineapple buns from the oven" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden pt-16">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={slides[current].src}
          alt={slides[current].alt}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-background leading-tight mb-4">
            Authentic Taiwanese Bakery in Tampa
          </h1>
          <p className="text-lg md:text-xl text-background/90 font-body mb-6 max-w-xl">
            Freshly baked buns, egg tarts, and custom birthday cakes made daily.
          </p>
          <div className="flex items-center gap-2 mb-8">
            <div className="flex">
              {[...Array(4)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
              <Star className="w-5 h-5 text-gold" />
            </div>
            <span className="text-background/90 font-body text-sm font-medium">
              4.0 (107 Reviews) on Yelp
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href="#menu" className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold text-base hover:opacity-90 transition-opacity">
              View Menu
            </a>
            <a href="#cakes" className="border-2 border-background/80 text-background px-8 py-3 rounded-full font-semibold text-base hover:bg-background/10 transition-colors">
              Order Custom Cake
            </a>
          </div>
        </motion.div>
      </div>
      {/* Carousel dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-background scale-110" : "bg-background/40"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
