import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Laptop,
  TrendingUp,
  Leaf,
  CheckCircle,
  Briefcase,
  X,
} from "lucide-react";
import SemicircleFooter from "@/components/SemicircleFooter";
import Header from "@/components/Header";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0 },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function CareersPage() {
  const [openForm, setOpenForm] = useState(false);

  return (
    <>
    <Header />

    <div className="bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="relative py-20 px-6 md:px-12 text-center bg-gradient-to-br from-green-50 to-white overflow-hidden">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-3xl md:text-5xl font-bold mb-6"
        >
          Join Us in Building the Future of Agriculture
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed"
        >
          At Janaai Fresh Mart, we are creating opportunities for individuals
          who want to work at the intersection of technology, agriculture, and
          supply chain innovation. Our mission is to build a smarter, more
          efficient, and transparent ecosystem that benefits both farmers and
          businesses across India.
        </motion.p>

        <img
          src="https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?q=80&w=1200"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
      </section>

      {/* WHY WORK WITH US */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.img
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200"
            className="rounded-2xl shadow-lg w-full h-72 object-cover"
          />

          <motion.div variants={fadeRight} initial="hidden" whileInView="show">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Why Work With Us
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              We are a fast-growing startup solving real-world agricultural
              challenges. At Janaai Fresh Mart, every role contributes directly
              to improving farmer livelihoods, reducing wastage, and building a
              more efficient supply chain system.
            </p>

            <div className="space-y-4">
              {[
                "Work on real-world problems with high impact",
                "Be part of a fast-growing startup environment",
                "Opportunity to scale with the company",
                "Collaborative and innovation-driven culture",
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle className="text-green-600 mt-1" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Open Roles
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mb-12">
            We are looking for passionate individuals across multiple domains
            who are excited to build impactful solutions and grow with us.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Supply Chain & Operations", icon: <TrendingUp /> },
              { title: "Technology & Product Development", icon: <Laptop /> },
              { title: "Sales & Business Development", icon: <Users /> },
              { title: "Agri Field Operations", icon: <Leaf /> },
            ].map((role, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl"
              >
                <div className="text-green-600 mb-3">{role.icon}</div>
                <h3 className="font-semibold mb-4">{role.title}</h3>

                <button
                  onClick={() => setOpenForm(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div variants={fadeLeft} initial="hidden" whileInView="show">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              Our Culture
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              We believe in ownership, innovation, and collaboration. Every team
              member has the opportunity to contribute ideas, solve problems,
              and make a meaningful impact.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Whether you work in technology, operations, or field execution,
              your contribution directly affects farmers and businesses across
              India.
            </p>
          </motion.div>

          <motion.img
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200"
            className="rounded-2xl shadow-lg w-full h-72 object-cover"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12 text-center bg-gradient-to-r from-green-100 to-green-50">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show">
          <Briefcase className="mx-auto text-green-600 mb-4" size={40} />

          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Grow With Us
          </h2>

          <p className="text-gray-600 mb-6">
            Grow with us and be part of a mission that empowers farmers and
            businesses across India.
          </p>

          <button
            onClick={() => setOpenForm(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition"
          >
            Apply Now
          </button>
        </motion.div>
      </section>

      {/* MODAL FORM */}
      <AnimatePresence>
        {openForm && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenForm(false)}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-lg p-6 relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpenForm(false)}
                className="absolute top-4 right-4"
              >
                <X />
              </button>

              <h2 className="text-xl font-semibold mb-4">
                Apply for a Position
              </h2>

              <form className="space-y-4">
                <input className="w-full border p-3 rounded-lg" placeholder="Full Name" />
                <input className="w-full border p-3 rounded-lg" placeholder="Email" />
                <input className="w-full border p-3 rounded-lg" placeholder="Phone" />

                <select className="w-full border p-3 rounded-lg">
                  <option>Select Role</option>
                  <option>Supply Chain & Operations</option>
                  <option>Technology & Product Development</option>
                  <option>Sales & Business Development</option>
                  <option>Agri Field Operations</option>
                </select>

                <textarea
                  className="w-full border p-3 rounded-lg"
                  placeholder="Why do you want to join us?"
                />

                <input type="file" className="w-full border p-3 rounded-lg" />

                <button className="w-full bg-green-600 text-white py-3 rounded-lg">
                  Submit Application
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-10" />
    </div>
    <SemicircleFooter />
    </>
  );
}