import { motion } from "framer-motion";
import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";

const MissionVision = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-500 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Our Mission & Vision
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-sm md:text-lg text-green-100"
          >
            Driving the future of fresh produce sourcing with innovation,
            trust, and sustainability.
          </motion.p>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-16 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <motion.img
            src="https://images.unsplash.com/photo-1606787366850-de6330128bfc"
            alt="Mission"
            className="rounded-xl shadow-lg w-full h-[350px] object-cover"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our mission is to simplify and modernize the procurement of fresh
              produce by leveraging cutting-edge technology, operational
              excellence, and complete supply-chain transparency.
            </p>

            <p className="text-gray-600 leading-relaxed">
              We aim to eliminate inefficiencies, reduce dependency on
              intermediaries, and empower businesses with real-time insights,
              consistent quality, and reliable delivery systems.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Our Vision
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              We envision becoming India’s most trusted and scalable
              farm-to-business fresh commerce ecosystem.
            </p>

            <p className="text-gray-600 leading-relaxed">
              By building strong relationships with farmers, adopting
              sustainable practices, and leveraging digital transformation, we
              strive to create a seamless and transparent agricultural supply
              chain that benefits everyone.
            </p>
          </motion.div>

          {/* IMAGE */}
          <motion.img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
            alt="Vision"
            className="rounded-xl shadow-lg w-full h-[350px] object-cover"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          />
        </div>
      </section>

      {/* CORE VALUES CARDS */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Our Core Values
          </h2>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            Principles that guide everything we do
          </p>
        </div>

        <div className="container mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            {
              title: "Transparency",
              desc: "Clear pricing and open supply chain practices.",
              icon: "🔍",
            },
            {
              title: "Quality First",
              desc: "Only premium-grade produce delivered consistently.",
              icon: "🌿",
            },
            {
              title: "Farmer Empowerment",
              desc: "Supporting farmers with fair and direct access.",
              icon: "👨‍🌾",
            },
            {
              title: "Sustainability",
              desc: "Eco-friendly sourcing and minimal waste.",
              icon: "♻️",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-2 text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 px-4 bg-green-600 text-white text-center">
        <motion.h2
          className="text-2xl md:text-3xl font-bold mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Join Our Journey
        </motion.h2>

        <p className="max-w-xl mx-auto text-sm md:text-base mb-6 text-green-100">
          Be a part of a smarter, transparent, and future-ready agricultural
          ecosystem.
        </p>

        <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>

      <SemicircleFooter />
    </div>
  );
};

export default MissionVision;