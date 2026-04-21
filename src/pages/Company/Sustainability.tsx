import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  Leaf,
  Recycle,
  Globe,
  Truck,
  Droplets,
  Sprout,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

export default function Sustainability() {
  const cards = [
    {
      title: "Eco Farming",
      desc: "Promoting sustainable farming with low chemical use, better soil health, and eco-friendly cultivation methods.",
      icon: <Leaf className="text-green-600" size={28} />,
    },
    {
      title: "Waste Reduction",
      desc: "Reducing food wastage with demand forecasting, better storage, and optimized supply chain planning.",
      icon: <Recycle className="text-green-600" size={28} />,
    },
    {
      title: "Green Logistics",
      desc: "Smart route optimization helps reduce fuel consumption and carbon footprint.",
      icon: <Truck className="text-green-600" size={28} />,
    },
    {
      title: "Rural Growth",
      desc: "Helping farmers access larger urban markets and improve their income opportunities.",
      icon: <Globe className="text-green-600" size={28} />,
    },
  ];

  return (
    <>
      <Header />

      <div className="bg-gray-50 text-gray-800">
        {/* HERO */}
        <section className="relative py-24 px-6 bg-gradient-to-br from-green-50 to-white text-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399"
            alt="Sustainability"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />

          <div className="relative z-10 max-w-5xl mx-auto">
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Sustainability
            </motion.h1>

            <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
              Building a future-ready agricultural ecosystem where sustainability,
              profitability, and environmental responsibility grow together.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
              alt="Green Farming"
              className="rounded-3xl shadow-xl h-[400px] w-full object-cover"
            />

            <div>
              <h2 className="text-3xl font-bold mb-6">
                Sustainable Agriculture for Tomorrow
              </h2>

              <p className="text-gray-600 leading-relaxed mb-4">
                At Janaai Fresh Mart, sustainability is deeply integrated into
                our sourcing, logistics, and farmer partnership ecosystem.
              </p>

              <p className="text-gray-600 leading-relaxed">
                From water conservation to reduced wastage and green transport,
                every step is designed to create long-term positive impact.
              </p>
            </div>
          </div>
        </section>

        {/* CARDS */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-14">
              Our Sustainability Initiatives
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cards.map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition"
                >
                  <div className="mb-4">{card.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
            {[
              { icon: <Droplets />, title: "Water Saving" },
              { icon: <Sprout />, title: "Healthy Soil" },
              { icon: <TrendingUp />, title: "Higher Yield" },
              { icon: <ShieldCheck />, title: "Low Waste" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-6 text-center shadow-md"
              >
                <div className="text-green-600 flex justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>
      </div>

      <SemicircleFooter />
    </>
  );
}