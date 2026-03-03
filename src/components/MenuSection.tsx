import { motion } from "framer-motion";
import custardBun from "@/assets/custard-bun.jpg";
import eggTarts from "@/assets/egg-tarts.jpg";
import pineappleBuns from "@/assets/pineapple-buns.jpg";
import porkBuns from "@/assets/pork-buns.jpg";
import redBeanBun from "@/assets/red-bean-bun.jpg";
import coconutCustardBun from "@/assets/coconut-custard-bun.jpg";
import spongeCake from "@/assets/sponge-cake.jpg";
import tiramisuCake from "@/assets/tiramisu-cake.jpg";
import birthdayCake from "@/assets/birthday-cake.jpg";
import fruitCake from "@/assets/fruit-cake.jpg";
import greenTeaCake from "@/assets/green-tea-cake.jpg";

const items = [
  { name: "Custard Bun", img: custardBun, desc: "Soft bun filled with rich egg custard cream.", price: "$1.50", fav: false },
  { name: "Egg Tart", img: eggTarts, desc: "Flaky pastry with silky smooth egg custard.", price: "$1.75", fav: true },
  { name: "Pineapple Bun", img: pineappleBuns, desc: "Crispy sugar crust on fluffy sweet bread.", price: "$1.50", fav: false },
  { name: "Pork Bun", img: porkBuns, desc: "Steamed bun stuffed with savory seasoned pork.", price: "$2.00", fav: true },
  { name: "Red Bean Bun", img: redBeanBun, desc: "Soft bun with sweet red bean paste filling.", price: "$1.50", fav: false },
  { name: "Coconut Custard Bun", img: coconutCustardBun, desc: "Coconut cream and custard in a soft bun.", price: "$1.75", fav: false },
  { name: "Sponge Cake", img: spongeCake, desc: "Light, airy Taiwanese-style sponge cake.", price: "$3.00", fav: false },
  { name: "Tiramisu Cake", img: tiramisuCake, desc: "Layered coffee and mascarpone cream cake.", price: "$4.00", fav: false },
  { name: "Birthday Cake", img: birthdayCake, desc: "Custom decorated cake for celebrations.", price: "From $25", fav: false },
  { name: "Fruit Cake", img: fruitCake, desc: "Light cream cake topped with fresh seasonal fruit.", price: "From $22", fav: false },
  { name: "Green Tea Cake", img: greenTeaCake, desc: "Matcha-flavored sponge with green tea cream.", price: "$4.50", fav: false },
];

const MenuSection = () => (
  <section id="menu" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-3">Our Menu</h2>
        <p className="text-muted-foreground font-body max-w-lg mx-auto">Baked fresh daily with authentic Taiwanese recipes. Most items just $1–$3!</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              {item.fav && (
                <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                  ⭐ Customer Favorite
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-heading font-semibold text-lg text-foreground">{item.name}</h3>
                <span className="text-primary font-semibold font-body text-sm">{item.price}</span>
              </div>
              <p className="text-muted-foreground text-sm font-body">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MenuSection;
