import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  Newspaper,
  TrendingUp,
  Globe,
  Building2,
} from "lucide-react";

export default function PressMedia() {
  const news = [
    {
      title: "Farmer-First Supply Chain",
      desc: "Recognized for empowering farmers with direct sourcing and transparent pricing.",
    },
    {
      title: "Expansion Across Cities",
      desc: "Rapid growth across urban and tier-2 markets with strong logistics support.",
    },
    {
      title: "Scalable Infrastructure",
      desc: "Developing collection centers and future-ready distribution systems.",
    },
  ];

  return (
    <>
      <Header />

      <div className="bg-gray-50 text-gray-800">
        {/* HERO */}
        <section className="relative py-24 px-6 bg-white text-center">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c"
            alt="Press Media"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />

          <div className="relative z-10 max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Press & Media
            </h1>

            <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
              Discover how Janaai Fresh Mart is transforming the agricultural
              supply chain through innovation and farmer-first solutions.
            </p>
          </div>
        </section>

        {/* FEATURE IMAGE */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <img
              src="https://images.unsplash.com/photo-1495020689067-958852a7765e"
              alt="Press Coverage"
              className="w-full h-[400px] rounded-3xl shadow-xl object-cover mb-12"
            />

            <div className="grid md:grid-cols-3 gap-6">
              {news.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition"
                >
                  <Newspaper className="text-green-600 mb-4" size={30} />

                  <h3 className="text-xl font-semibold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <TrendingUp />,
                title: "Growth Story",
              },
              {
                icon: <Globe />,
                title: "Market Reach",
              },
              {
                icon: <Building2 />,
                title: "Infrastructure",
              },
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