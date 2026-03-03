import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  { name: "Vivian W.", text: "Best egg tarts in Tampa! Flaky, creamy, and so affordable. I always grab a box for my family. The pork buns are incredible too." },
  { name: "Artemis F.", text: "Hidden gem near USF! Everything is freshly baked and the prices are unbeatable. The pineapple buns are my favorite — crispy top and soft inside." },
  { name: "Khoi N.", text: "Ordered a birthday cake for my mom and it was beautiful! Light whipped cream, fresh fruits, and not too sweet. Will order again for sure." },
  { name: "Melissa S.", text: "The custard buns and red bean buns are amazing. Generous fillings and the bread is always soft. Best Asian bakery in the Tampa area." },
];

const ReviewsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((p) => (p - 1 + reviews.length) % reviews.length);
  const next = () => setIdx((p) => (p + 1) % reviews.length);
  const r = reviews[idx];

  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-2">What Our Customers Say</h2>
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(4)].map((_, i) => <Star key={i} className="w-5 h-5 fill-gold text-gold" />)}
            <Star className="w-5 h-5 text-gold" />
            <span className="ml-2 text-muted-foreground text-sm font-body">4.0 avg · 107 reviews</span>
          </div>
        </motion.div>
        <div className="relative">
          <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 p-2 rounded-full bg-card shadow hover:bg-secondary transition" aria-label="Previous review">
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="px-8">
            <p className="text-lg md:text-xl font-body text-foreground/80 italic mb-6 leading-relaxed">"{r.text}"</p>
            <p className="font-heading font-semibold text-primary">{r.name}</p>
          </motion.div>
          <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 p-2 rounded-full bg-card shadow hover:bg-secondary transition" aria-label="Next review">
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>
        <a
          href="https://www.yelp.com/biz/fortune-star-bakery-tampa"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-10 text-primary font-semibold font-body underline underline-offset-4 hover:text-accent transition-colors"
        >
          See all reviews on Yelp →
        </a>
      </div>
    </section>
  );
};

export default ReviewsSection;
