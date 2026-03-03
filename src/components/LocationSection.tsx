import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const hours = [
  { day: "Monday", time: "8:30 AM – 7:00 PM" },
  { day: "Tuesday", time: "8:30 AM – 7:00 PM" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "8:30 AM – 7:00 PM" },
  { day: "Friday", time: "8:30 AM – 7:00 PM" },
  { day: "Saturday", time: "8:30 AM – 7:00 PM" },
  { day: "Sunday", time: "8:30 AM – 7:00 PM" },
];

const LocationSection = () => (
  <section id="location" className="py-20 bg-secondary/40">
    <div className="container mx-auto px-4">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-heading font-bold text-foreground text-center mb-14">
        Visit Us
      </motion.h2>
      <div className="grid lg:grid-cols-2 gap-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div className="rounded-xl overflow-hidden shadow-md aspect-video">
            <iframe
              title="Fortune Star Bakery location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.9!2d-82.4133!3d28.0539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c34e3b5bdbcf%3A0x0!2s1106+E+Fowler+Ave+Tampa+FL+33612!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div>
              <p className="font-body font-semibold text-foreground">1106 E Fowler Ave, Tampa, FL 33612</p>
              <p className="text-muted-foreground text-sm font-body">Inside MD Market · Located near USF</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-1 shrink-0" />
            <a href="tel:8139306331" className="font-body font-semibold text-foreground hover:text-primary transition-colors">(813) 930-6331</a>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary mt-1 shrink-0" />
            <div className="font-body text-sm space-y-1">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between gap-6">
                  <span className={`font-medium ${h.time === "Closed" ? "text-destructive" : "text-foreground"}`}>{h.day}</span>
                  <span className={h.time === "Closed" ? "text-destructive font-semibold" : "text-muted-foreground"}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
          <a
            href="https://www.google.com/maps/dir//1106+E+Fowler+Ave,+Tampa,+FL+33612"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            <Navigation className="w-4 h-4" /> Get Directions
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LocationSection;
