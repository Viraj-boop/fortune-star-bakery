import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background/80 py-14">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="font-heading text-xl font-bold text-background mb-3">Fortune Star Bakery</h3>
          <p className="text-sm font-body leading-relaxed">Authentic Taiwanese bakery in Tampa serving fresh baked goods daily near USF.</p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-background mb-3">Contact</h4>
          <div className="space-y-2 text-sm font-body">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0" /> 1106 E Fowler Ave, Tampa, FL 33612</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> (813) 930-6331</p>
            <p className="flex items-center gap-2"><Clock className="w-4 h-4 shrink-0" /> Mon–Tue, Thu–Sun: 8:30 AM–7 PM</p>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-background mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm font-body">
            <li><a href="#menu" className="hover:text-background transition-colors">Menu</a></li>
            <li><a href="#cakes" className="hover:text-background transition-colors">Custom Cakes</a></li>
            <li><a href="#reviews" className="hover:text-background transition-colors">Reviews</a></li>
            <li><a href="#location" className="hover:text-background transition-colors">Location</a></li>
            <li><a href="#about" className="hover:text-background transition-colors">About</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-background mb-3">Follow Us</h4>
          <div className="flex gap-3">
            <a href="https://www.yelp.com/biz/fortune-star-bakery-tampa" target="_blank" rel="noopener noreferrer" className="hover:text-background transition-colors text-sm font-body underline underline-offset-2">
              Yelp
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/20 mt-10 pt-6 text-center text-xs font-body">
        © {new Date().getFullYear()} Fortune Star Bakery. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
