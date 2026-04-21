import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Leaf,
  Package,
  Truck,
  BadgeCheck,
  Clock3,
  Star,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

export default function QualityAssurance() {
  const process = [
    {
      title: "Farm-Level Inspection",
      desc: "Every product starts with strict farm-level inspection. Our team ensures crop health, freshness, and harvesting quality before dispatch.",
      icon: <Leaf className="text-green-600" size={28} />,
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854",
    },
    {
      title: "Safe Packaging",
      desc: "All products are packed using hygienic and secure packaging methods to preserve freshness and reduce transit damage.",
      icon: <Package className="text-green-600" size={28} />,
      img: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
    },
    {
      title: "Final Delivery Check",
      desc: "Before reaching customers, each product undergoes a final quality check for consistency and satisfaction.",
      icon: <Truck className="text-green-600" size={28} />,
      img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c",
    },
  ];

  const trustPoints = [
    {
      icon: <BadgeCheck size={30} />,
      title: "Certified Quality Checks",
    },
    {
      icon: <Clock3 size={30} />,
      title: "On-Time Delivery",
    },
    {
      icon: <ShieldCheck size={30} />,
      title: "Safe Handling",
    },
    {
      icon: <Star size={30} />,
      title: "Premium Freshness",
    },
  ];

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gray-50 text-gray-800">
        {/* HERO */}
        <section className="relative py-24 px-6 bg-gradient-to-br from-green-50 to-white text-center overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1589927986089-35812388d1f4"
            alt="Quality Banner"
            className="absolute inset-0 w-full h-full object-cover opacity-10"
          />

          <div className="relative z-10 max-w-5xl mx-auto">
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Quality Assurance
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
            >
              At Janaai Fresh Mart, quality is our promise. From sourcing at the
              farm level to final doorstep delivery, every product passes
              multiple quality checkpoints.
            </motion.p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399"
              alt="Fresh Produce"
              className="rounded-3xl shadow-xl h-[400px] w-full object-cover"
            />

            <div>
              <h2 className="text-3xl font-bold mb-6">
                Premium Quality Standards
              </h2>

              <p className="text-gray-600 leading-relaxed mb-4">
                We maintain a strict quality control system that ensures
                freshness, hygiene, and consistency throughout the supply chain.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Every vegetable and fruit is checked, graded, safely packed, and
                delivered under monitored conditions.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-14">
              Our Quality Process
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {process.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-60 object-cover"
                  />

                  <div className="p-6">
                    <div className="mb-4">{item.icon}</div>

                    <h3 className="text-xl font-semibold mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* VIDEO SECTION */}
        <section className="py-20 px-6 bg-gradient-to-br from-green-50 to-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Watch Our Quality Process
              </h2>

              <p className="text-gray-600 leading-relaxed text-lg">
                See how our products move from farm to customer with strict
                quality standards, safe packaging, and fast delivery systems.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <iframe
                className="w-full h-[300px] md:h-[420px]"
                src="https://www.youtube.com/embed/6oTurM7gESE"
                title="Quality Assurance Video"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>

        {/* TRUST */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-14">
              Why Customers Trust Us
            </h2>

            <div className="grid md:grid-cols-4 gap-6">
              {trustPoints.map((item, i) => (
                <div
                  key={i}
                  className="bg-gray-50 rounded-2xl p-6 shadow-md text-center hover:shadow-xl transition"
                >
                  <div className="text-green-600 flex justify-center mb-4">
                    {item.icon}
                  </div>

                  <h3 className="font-semibold">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 text-center bg-gradient-to-r from-green-100 to-green-50">
          <ShieldCheck
            className="mx-auto text-green-600 mb-4"
            size={48}
          />

          <h2 className="text-4xl font-bold mb-6">
            Trusted Freshness Every Day
          </h2>

          <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
            Our mission is to deliver premium quality agricultural products with
            complete transparency, trust, and consistency.
          </p>
        </section>
      </div>

      <SemicircleFooter />
    </>
  );
}