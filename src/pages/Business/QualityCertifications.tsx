import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle,
  FileCheck,
  Globe,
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

export default function QualityCertificationsPage() {
  return (
    <>
      <Header />
      <div className="bg-white text-gray-800 overflow-hidden">

        {/* HERO */}
        <section className="relative py-20 px-6 md:px-12 text-center bg-gradient-to-br from-green-50 to-white">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Quality Certifications
            </h1>

            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              We follow strict standards to ensure trust, safety, and consistency
              across our entire supply chain — from farm sourcing to final delivery.
            </p>
          </motion.div>

          <img
            src="https://images.unsplash.com/photo-1581093588401-22b7b1a1c8b6?q=80&w=1400&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />
        </section>

        {/* COMPLIANCE SECTION */}
        <section className="py-20 px-6 md:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">

            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-6">
              Our Compliance Standards
            </h2>

            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
              Our operations are built on structured quality frameworks that ensure
              consistency, transparency, and food safety across every stage.
            </p>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                {
                  icon: <ShieldCheck />,
                  title: "Farm Sourcing Compliance",
                  desc: "Ensuring all sourcing practices meet strict agricultural and ethical standards.",
                },
                {
                  icon: <CheckCircle />,
                  title: "Quality Grading Systems",
                  desc: "Standardized grading ensures uniform product quality across all orders.",
                },
                {
                  icon: <FileCheck />,
                  title: "Food Safety Protocols",
                  desc: "Strict hygiene and safety measures maintained during handling and packaging.",
                },
                {
                  icon: <Globe />,
                  title: "Supply Chain Transparency",
                  desc: "End-to-end visibility ensures traceability and accountability.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border"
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

        {/* CURRENT CERTIFICATIONS */}
        <section className="py-20 px-6 md:px-12 bg-white">
          <div className="max-w-6xl mx-auto text-center">

            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Our Certifications
            </h2>

            <p className="text-gray-600 mb-12">
              These certifications reflect our current commitment to maintaining
              high standards of food safety, quality, and operational excellence.
            </p>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  name: "FSSAI Certification",
                  img: "https://dummyimage.com/600x400/22c55e/ffffff&text=FSSAI+Certification",
                },
                {
                  name: "ISO 22000 (Food Safety Management)",
                  img: "https://dummyimage.com/600x400/16a34a/ffffff&text=ISO+22000",
                },
                {
                  name: "GlobalG.A.P. Certification",
                  img: "https://dummyimage.com/600x400/15803d/ffffff&text=GlobalG.A.P.",
                },
              ].map((cert, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border"
                >
                  <img
                    src={cert.img}
                    alt={cert.name}
                    className="w-full h-52 object-cover"
                  />

                  <div className="p-5 text-center">
                    <h3 className="font-semibold text-gray-800">
                      {cert.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Certified & Verified Standard
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FUTURE ROADMAP (FIXED) */}
        <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-green-50 to-white">
          <div className="max-w-5xl mx-auto text-center">

            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Certification Roadmap
            </h2>

            <p className="text-gray-600 mb-10">
              As we scale, we aim to adopt advanced global standards that further
              enhance operational efficiency, sustainability, and international
              compliance.
            </p>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              className="grid md:grid-cols-3 gap-6"
            >
              {[
                "HACCP (Hazard Analysis & Critical Control Points)",
                "ISO 9001 (Quality Management Systems)",
                "Organic Certification Standards",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border"
                >
                  <CheckCircle className="text-green-600 mb-3 mx-auto" />
                  <p className="font-medium">{item}</p>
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