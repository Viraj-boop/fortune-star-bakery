import { motion } from "framer-motion";
import fruitCake from "@/assets/fruit-cake.jpg";
import birthdayCake from "@/assets/birthday-cake.jpg";
import greenTeaCake from "@/assets/green-tea-cake.jpg";

const cakes = [
  { src: fruitCake, alt: "Fresh fruit cake", label: "Fresh Fruit Cake" },
  { src: birthdayCake, alt: "Birthday celebration cake", label: "Birthday Cake" },
  { src: greenTeaCake, alt: "Green tea matcha cake", label: "Green Tea Cake" },
];

const CustomCakesSection = () => (
  <section id="cakes" className="py-20 bg-secondary/40">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">Custom Birthday Cakes</h2>
          <p className="text-muted-foreground font-body mb-6 max-w-lg">
            Our custom cakes feature light, not-overly-sweet whipped cream frosting topped with fresh seasonal fruits. Beautifully decorated and affordably priced — perfect for any celebration.
          </p>
          <ul className="space-y-3 mb-8 font-body text-foreground/80">
            <li className="flex items-center gap-2"><span className="text-gold text-lg">✦</span> Starting from $22 (8" round)</li>
            <li className="flex items-center gap-2"><span className="text-gold text-lg">✦</span> 24-hour advance pre-order recommended</li>
            <li className="flex items-center gap-2"><span className="text-gold text-lg">✦</span> Custom flavors: vanilla, green tea, taro, fruit</li>
            <li className="flex items-center gap-2"><span className="text-gold text-lg">✦</span> Fresh fruits & elegant decoration included</li>
          </ul>
          <a href="tel:8139306331" className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity">
            Call to Pre-Order
          </a>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
          <img src={cakes[0].src} alt={cakes[0].alt} className="rounded-xl shadow-md w-full h-64 object-cover col-span-2" loading="lazy" />
          <img src={cakes[1].src} alt={cakes[1].alt} className="rounded-xl shadow-md w-full h-48 object-cover" loading="lazy" />
          <img src={cakes[2].src} alt={cakes[2].alt} className="rounded-xl shadow-md w-full h-48 object-cover" loading="lazy" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default CustomCakesSection;
