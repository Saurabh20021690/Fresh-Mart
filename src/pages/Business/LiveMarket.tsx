import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  TrendingUp,
  BarChart3,
  LineChart,
  Clock,
  IndianRupee,
  ShieldCheck,
  Activity,
  Target,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function LiveMarketPage() {
  return (
    <>
    <Header />
    <div className="bg-gray-50 text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="relative py-20 px-6 md:px-12 text-center bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-4xl mx-auto z-10 relative">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Live Market Prices
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl leading-relaxed"
          >
            Stay ahead with real-time mandi and farm-gate pricing insights
            designed for smarter procurement and better decision-making.
          </motion.p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?q=80&w=1400&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </section>

      {/* WHAT YOU GET */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            What You Get
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Powerful insights and real-time data tools to help businesses stay
            ahead in a dynamic agricultural market.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: <Clock />,
                title: "Daily Updated Prices",
                desc: "Access real-time vegetable pricing data updated daily from mandis and farm-gate sources.",
              },
              {
                icon: <BarChart3 />,
                title: "Region-wise Comparison",
                desc: "Compare pricing across multiple regions to identify cost advantages and sourcing opportunities.",
              },
              {
                icon: <TrendingUp />,
                title: "Demand & Supply Trends",
                desc: "Understand market trends with demand-supply insights to optimize buying decisions.",
              },
              {
                icon: <LineChart />,
                title: "Historical Data Insights",
                desc: "Analyze past price trends to predict future movements and plan procurement effectively.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-[1px] rounded-2xl bg-gradient-to-br from-green-200 to-green-500 hover:scale-[1.03] transition"
              >
                <div className="bg-white p-6 rounded-2xl shadow-md h-full hover:shadow-xl transition">
                  <div className="text-green-600 mb-3">{item.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IMAGE + IMPACT */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <motion.img
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            src="https://images.unsplash.com/photo-1589927986089-35812388d1f4?q=80&w=1400&auto=format&fit=crop"
            className="rounded-2xl shadow-lg w-full h-80 object-cover"
          />

          {/* CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
          >
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Business Impact
            </h2>

            <p className="text-gray-600 mb-8">
              Our live pricing intelligence helps businesses make smarter,
              faster, and more profitable procurement decisions in a constantly
              changing market.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: <Target />,
                  text: "Make informed purchasing decisions with accurate data",
                },
                {
                  icon: <ShieldCheck />,
                  text: "Avoid sudden price fluctuations and risks",
                },
                {
                  icon: <Activity />,
                  text: "Improve procurement planning and efficiency",
                },
                {
                  icon: <IndianRupee />,
                  text: "Increase profit margins with smarter sourcing",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex gap-3 items-start bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <div className="text-green-600 mt-1">{item.icon}</div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 md:px-12 text-center bg-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Make Smarter Procurement Decisions
          </h2>

          <p className="text-gray-600 mb-6">
            Leverage real-time market intelligence to stay ahead of price
            changes, reduce risks, and maximize profitability.
          </p>

          <button className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition">
            Explore Market Data
          </button>
        </motion.div>
      </section>

      <div className="h-10" />
    </div>
    <SemicircleFooter />
    </>
  );
}