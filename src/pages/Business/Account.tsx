import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  UserCheck,
  Package,
  Truck,
  Clock,
  CreditCard,
  FileText,
  CheckCircle,
  ArrowRight,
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

export default function CorporateAccountPage() {
  return (
       <>
    <Header />
    <div className="bg-gray-50 text-gray-800 overflow-hidden">

      {/* HERO */}
      <section className="relative py-24 px-6 md:px-12 text-center bg-gradient-to-br from-green-100 to-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Open Corporate Account
          </h1>

          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            Unlock the full potential of bulk sourcing with Janaai Fresh Mart.
            Simplify procurement, reduce costs, and gain full control over your
            supply chain operations.
          </p>
        </motion.div>

        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </section>

      {/* WHAT YOU GET (GLASS CARDS) */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
            What You Get
          </h2>

          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Powerful tools and dedicated support designed to streamline your
            bulk procurement process.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <UserCheck />,
                title: "Dedicated Account Manager",
                desc: "Personalized support to manage your orders and ensure smooth operations.",
              },
              {
                icon: <Package />,
                title: "Custom Bulk Pricing",
                desc: "Get exclusive pricing tailored to your volume and business needs.",
              },
              {
                icon: <Truck />,
                title: "Scheduled Deliveries",
                desc: "Plan recurring deliveries to match your business demand cycles.",
              },
              {
                icon: <Clock />,
                title: "Real-Time Tracking",
                desc: "Track every order with full transparency and live updates.",
              },
              {
                icon: <CreditCard />,
                title: "Credit Facility",
                desc: "Flexible payment options available for eligible businesses.",
              },
              {
                icon: <FileText />,
                title: "Centralized Management",
                desc: "Manage all orders, billing, and transactions in one place.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="backdrop-blur-md bg-white/70 border p-6 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="text-green-600 mb-3">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS (STEP FLOW) */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            How It Works
          </h2>

          <p className="text-gray-600 mb-12">
            Getting started is simple and fast. Follow these steps to begin your
            bulk sourcing journey.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                step: "01",
                title: "Sign Up",
                desc: "Register and submit your business details for onboarding.",
              },
              {
                step: "02",
                title: "Verification",
                desc: "Our team verifies your account and activates your access.",
              },
              {
                step: "03",
                title: "Start Ordering",
                desc: "Place bulk orders and manage deliveries seamlessly.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border"
              >
                <div className="text-green-600 text-2xl font-bold mb-3">
                  {item.step}
                </div>

                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA (STRONG PREMIUM BLOCK) */}
      <section className="py-24 px-6 md:px-12 text-center bg-gradient-to-r from-green-600 to-green-500 text-white">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-2xl md:text-4xl font-semibold mb-6">
            Start Sourcing Smarter Today
          </h2>

          <p className="mb-8 text-lg">
            Partner with Janaai Fresh Mart and transform your procurement
            process with efficiency, transparency, and control.
          </p>

          <button className="bg-white text-green-600 px-8 py-3 rounded-xl shadow-lg hover:bg-gray-100 transition flex items-center gap-2 mx-auto">
            Open Account <ArrowRight size={18} />
          </button>
        </motion.div>
      </section>

      <div className="h-10" />
    </div>
     <SemicircleFooter />
    </>
  );
}