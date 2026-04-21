import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  Users,
  Leaf,
  TrendingUp,
  Handshake,
  CheckCircle,
  IndianRupee,
  Clock,
  BarChart3,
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

export default function PartnerFarmsPage() {
  return (
    <>
    <Header />
    <div className="bg-gray-50 text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="relative py-20 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Partner Farms
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            We collaborate with a trusted network of farms and agricultural
            partners to ensure a consistent, scalable, and high-quality supply
            chain built on trust and long-term relationships.
          </p>
        </motion.div>

        <img
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1400&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </section>

      {/* PARTNERSHIP MODEL (FLOATING CARDS STYLE) */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            Our Partnership Model
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Our approach focuses on building long-term, transparent, and
            scalable partnerships with farmers by combining technology,
            planning, and trust.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: <Users />,
                title: "Verified Onboarding",
                desc: "Every farmer is carefully verified to ensure quality, reliability, and long-term collaboration.",
              },
              {
                icon: <Leaf />,
                title: "Crop Planning",
                desc: "We align crop production with real-time demand to reduce wastage and improve efficiency.",
              },
              {
                icon: <Handshake />,
                title: "Long-Term Relationships",
                desc: "We build sustainable partnerships focused on mutual growth and stability.",
              },
              {
                icon: <TrendingUp />,
                title: "Demand Forecasting",
                desc: "Transparent forecasting helps farmers plan production with confidence.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="relative bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition border group"
              >
                <div className="text-green-600 mb-3">{item.icon}</div>

                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Hover effect */}
                <div className="absolute inset-0 rounded-2xl border border-green-500 opacity-0 group-hover:opacity-100 transition" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* BENEFITS FOR FARMERS (IMAGE + CARDS) */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <motion.img
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1400&auto=format&fit=crop"
            className="w-full h-80 object-cover rounded-2xl shadow-lg"
          />

          {/* CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
          >
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Benefits for Farmers
            </h2>

            <div className="space-y-5">
              {[
                {
                  icon: <CheckCircle />,
                  title: "Assured Demand",
                  desc: "Farmers gain confidence with guaranteed demand for their produce.",
                },
                {
                  icon: <IndianRupee />,
                  title: "Fair & Stable Pricing",
                  desc: "Transparent pricing ensures consistent and fair income.",
                },
                {
                  icon: <Clock />,
                  title: "Faster Payments",
                  desc: "Quick and reliable payments improve financial stability.",
                },
                {
                  icon: <BarChart3 />,
                  title: "Market Insights",
                  desc: "Access to real-time data helps farmers make smarter decisions.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex gap-4 bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <div className="text-green-600 mt-1">{item.icon}</div>

                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* VISION (CENTER PREMIUM BLOCK) */}
      <section className="py-20 px-6 md:px-12 bg-white text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="max-w-3xl mx-auto bg-gradient-to-br from-green-50 to-green-100 p-10 rounded-3xl shadow-lg"
        >
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Our Vision
          </h2>

          <p className="text-gray-700 leading-relaxed">
            To build a strong, reliable, and future-ready farmer ecosystem that
            empowers agricultural communities while ensuring a stable and
            efficient supply chain for businesses.
          </p>
        </motion.div>
      </section>

      <div className="h-10" />
    </div>
    <SemicircleFooter />
    </>
  );
}