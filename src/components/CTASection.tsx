import { motion } from "framer-motion";
import { Phone, Navigation, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const CTASection = () => {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks for subscribing! Check your email for a discount code.");
    setEmail("");
  };

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground mb-3">
            Visit Us Today or Preorder Your Cake
          </h2>
          <p className="text-primary-foreground/80 font-body mb-8 max-w-lg mx-auto">
            Stop by near USF or call ahead to reserve your favorite items. Custom cakes available with 24-hour notice.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="tel:8139306331" className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href="https://www.google.com/maps/dir//1106+E+Fowler+Ave,+Tampa,+FL+33612"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-primary-foreground/80 text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </div>
          <div className="max-w-md mx-auto">
            <p className="text-primary-foreground/80 font-body text-sm mb-3">Sign up for discounts & updates</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-full bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Email for newsletter"
              />
              <button type="submit" className="bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2">
                <Mail className="w-4 h-4" /> Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
