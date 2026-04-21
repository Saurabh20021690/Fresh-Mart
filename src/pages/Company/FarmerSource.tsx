import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  Leaf,
  Users,
  Tractor,
  CheckCircle,
  TrendingUp,
  ShieldCheck,
  IndianRupee,
  Package,
} from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function FarmersSourcingPage() {
  return (
    <>
    <Header />
    <div className="bg-gray-50 text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="relative py-20 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white text-center">
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Our Farmers & Sourcing
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl leading-relaxed"
          >
            At <span className="font-semibold">Janaai Fresh Mart</span>, sourcing
            is not just procurement — it is a carefully designed ecosystem built
            on trust, transparency, and technology. We combine data-driven
            insights with strong farmer partnerships to ensure consistent
            quality, freshness, and reliability.
          </motion.p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </section>

      {/* NETWORK */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            Our Network
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            We collaborate with a strong ecosystem of agricultural partners to
            ensure supply consistency, regional diversity, and high-quality
            sourcing across multiple markets.
          </p>

          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-md mb-12"
          />

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <Users className="w-8 h-8 text-green-600" />,
                title: "Verified Individual Farmers",
                desc: "We onboard and verify farmers directly, building long-term relationships based on trust, quality assurance, and consistent supply.",
              },
              {
                icon: <Leaf className="w-8 h-8 text-green-600" />,
                title: "Farmer Producer Organizations",
                desc: "Collaborating with FPOs enables us to scale sourcing operations efficiently while maintaining quality and traceability.",
              },
              {
                icon: <Tractor className="w-8 h-8 text-green-600" />,
                title: "Aggregators & Mandi Networks",
                desc: "Leveraging local networks helps us expand reach, ensure supply continuity, and support regional agricultural ecosystems.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                variants={item}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition border"
              >
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            Our Sourcing Approach
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            Our sourcing process ensures efficiency, fairness, and quality
            across every stage of the supply chain.
          </p>

          <img
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399"
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-md mb-12"
          />

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                title: "Farmer Onboarding & Verification",
                desc: "We ensure farmers meet strict quality and reliability standards before onboarding.",
                icon: <ShieldCheck />,
              },
              {
                title: "Direct Farm Sourcing",
                desc: "Eliminating intermediaries ensures better pricing and transparency.",
                icon: <Package />,
              },
              {
                title: "Region-Based Procurement",
                desc: "We source crops from regions best suited for their production.",
                icon: <Leaf />,
              },
              {
                title: "Demand-Driven Farming",
                desc: "Aligning production with demand minimizes wastage and improves efficiency.",
                icon: <TrendingUp />,
              },
              {
                title: "Fair Pricing & Fast Payments",
                desc: "Transparent pricing ensures trust and financial stability for farmers.",
                icon: <IndianRupee />,
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                variants={item}
                className="flex gap-4 p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition border"
              >
                <div className="text-green-600">{step.icon}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            Benefits of Our Model
          </h2>

          <p className="text-center text-gray-600 mb-10 max-w-3xl mx-auto">
            Our sourcing ecosystem creates value for farmers, businesses, and
            customers by ensuring efficiency, stability, and long-term growth.
          </p>

          {/* NEW IMAGE */}
          <img
  src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop"
  alt="Fresh produce supply chain"
  className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-md mb-12"
/>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                title: "Farmer Income Stability",
                desc: "Direct sourcing ensures better margins, faster payments, and predictable income streams.",
              },
              {
                title: "Higher Quality Produce",
                desc: "Optimized handling ensures fresher products with longer shelf life.",
              },
              {
                title: "Stable Pricing",
                desc: "Structured sourcing reduces price volatility and market uncertainty.",
              },
              {
                title: "Strong Supply Chain",
                desc: "Diversified sourcing builds a resilient and reliable supply network.",
              },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                variants={item}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border"
              >
                <CheckCircle className="text-green-600 mb-3" />
                <h3 className="font-semibold text-lg mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="h-10" />
    </div>
    <SemicircleFooter />
    </>
  );
}