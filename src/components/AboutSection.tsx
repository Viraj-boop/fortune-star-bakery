import { motion } from "framer-motion";
import bakeryInterior from "@/assets/bakery-interior.jpg";

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.img
          src={bakeryInterior}
          alt="Fortune Star Bakery interior with display case of fresh pastries"
          className="rounded-xl shadow-lg w-full h-80 lg:h-[420px] object-cover"
          loading="lazy"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">About Fortune Star</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-4">
            Fortune Star Bakery is a beloved Taiwanese bakery located near the University of South Florida in Tampa. We're known for our incredibly affordable pricing — most buns and pastries are just $1–$3 — and our generous, flavorful fillings.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed mb-4">
            Everything is baked fresh daily using authentic Taiwanese recipes passed down through generations. From our signature egg tarts with flaky pastry to our light whipped cream birthday cakes, we bring a taste of Taiwan to Tampa.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            Whether you're a USF student looking for an affordable snack, a family celebrating a birthday, or simply craving authentic Asian pastries — Fortune Star Bakery is your neighborhood favorite.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
