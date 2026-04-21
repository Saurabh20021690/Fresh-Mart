//import { motion } from "framer-motion";
//import { PlayCircle, Sprout, Tractor, Package, Truck, HeartHandshake } from "lucide-react";

//export default function FarmerJourneyPage() {
//  const galleryImages = [
//    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1400&auto=format&fit=crop",
//    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1400&auto=format&fit=crop",
//    "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1400&auto=format&fit=crop",
//    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1400&auto=format&fit=crop",
//    "https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?q=80&w=1400&auto=format&fit=crop",
//    "https://images.unsplash.com/photo-1457530378978-8bac673b8062?q=80&w=1400&auto=format&fit=crop",
//  ];
//  const steps = [
//    {
//      title: "Seed Selection",
//      desc: "Premium seeds are selected with care to ensure healthy growth and better yield.",
//      icon: <Sprout className="w-8 h-8" />,
//      image:
//        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Modern Farming",
//      desc: "Advanced irrigation, organic care, and farmer expertise help vegetables grow naturally.",
//      icon: <Tractor className="w-8 h-8" />,
//      image:
//        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Quality Packaging",
//      desc: "Fresh vegetables are sorted, cleaned, and packed with hygiene-first standards.",
//      icon: <Package className="w-8 h-8" />,
//      image:
//        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Fast Delivery",
//      desc: "From farms directly to your doorstep with freshness and nutrition preserved.",
//      icon: <Truck className="w-8 h-8" />,
//      image:
//        "https://images.unsplash.com/photo-1498579809087-ef1e558fd1da?q=80&w=1200&auto=format&fit=crop",
//    },
//  ];

//  return (
//    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50 text-gray-800 overflow-hidden">
//      {/* Premium Hero */}
//      <section className="relative min-h-screen flex items-center justify-center">
//        <video
//          autoPlay
//          muted
//          loop
//          playsInline
//          className="absolute inset-0 w-full h-full object-cover"
//        >
//          <source src="/public/video-1.mp4" />
//        </video>
//        <div className="absolute inset-0 bg-black/20" />

//        <motion.div
//          initial={{ opacity: 0, y: 40 }}
//          animate={{ opacity: 1, y: 0 }}
//          transition={{ duration: 0.8 }}
//          className="relative z-10 text-center px-4 max-w-5xl"
//        >
//          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
//            From <span className="text-lime-300">Farm</span> to Your Plate
//          </h1>
//          <p className="mt-6 text-lg md:text-2xl text-white/90 leading-8">
//            Experience the complete journey of every vegetable — from seed, soil, and hardworking farmers to fresh delivery at your home.
//          </p>
//          <button className="mt-8 inline-flex items-center gap-3 bg-white text-emerald-700 px-6 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 transition-all">
//            <PlayCircle className="w-6 h-6" /> Watch Farm Story
//          </button>
//        </motion.div>
//      </section>

//      {/* Farmer Story Section */}
//      <section className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
//        <motion.img
//          initial={{ opacity: 0, x: -40 }}
//          whileInView={{ opacity: 1, x: 0 }}
//          viewport={{ once: true }}
//          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1400&auto=format&fit=crop"
//          alt="farmer"
//          className="rounded-[2rem] shadow-2xl w-full h-[350px] md:h-[550px] object-cover"
//        />
//        <motion.div
//          initial={{ opacity: 0, x: 40 }}
//          whileInView={{ opacity: 1, x: 0 }}
//          viewport={{ once: true }}
//        >
//          <h2 className="text-4xl md:text-6xl font-black mb-6">Farmer’s Life & Dedication</h2>
//          <p className="text-lg text-gray-600 leading-9">
//            Farmers are the backbone of our nation. Their day begins before sunrise and ends after sunset.
//            Every fresh vegetable reflects their dedication, patience, and love for the land.
//            This page honors their hard work and shows customers the real journey behind freshness.
//          </p>
//          <div className="mt-8 flex items-center gap-3 text-emerald-700 font-bold text-lg">
//            <HeartHandshake className="w-6 h-6" /> Respect Farmers, Support Fresh Food
//          </div>
//        </motion.div>
//      </section>

//      {/* Premium Process Cards */}
//      <section className="py-20 px-4 max-w-7xl mx-auto">
//        <h2 className="text-4xl md:text-6xl font-black text-center mb-16">
//          The Complete Vegetable Journey
//        </h2>
//        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//          {steps.map((step, index) => (
//            <motion.div
//              key={index}
//              initial={{ opacity: 0, y: 40 }}
//              whileInView={{ opacity: 1, y: 0 }}
//              viewport={{ once: true }}
//              whileHover={{ y: -8 }}
//              className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-emerald-100"
//            >
//              <img
//                src={step.image}
//                alt={step.title}
//                className="w-full h-64 object-cover"
//              />
//              <div className="p-8">
//                <div className="text-emerald-600 mb-4">{step.icon}</div>
//                <h3 className="text-3xl font-bold mb-3">{step.title}</h3>
//                <p className="text-gray-600 leading-8 text-lg">{step.desc}</p>
//              </div>
//            </motion.div>
//          ))}
//        </div>
//      </section>

//      {/* Premium Gallery */}
//      <section className="py-20 bg-gradient-to-r from-emerald-700 to-lime-600 text-white">
//        <div className="max-w-7xl mx-auto px-4">
//          <h2 className="text-4xl md:text-6xl font-black text-center mb-14">
//            Digital Farm Gallery
//          </h2>
//          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//            {[
//              "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200&auto=format&fit=crop",
//              "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
//              "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1200&auto=format&fit=crop",
//            ].map((img, i) => (
//              <img key={i} src={img} className="rounded-3xl h-72 w-full object-cover shadow-2xl" />
//            ))}
//          </div>
//        </div>
//      </section>

//      {/* Story + Realistic Video Showcase */}
//      <section className="py-20 max-w-7xl mx-auto px-4">
//        <motion.div
//          initial={{ opacity: 0, y: 40 }}
//          whileInView={{ opacity: 1, y: 0 }}
//          viewport={{ once: true }}
//          className="grid lg:grid-cols-2 gap-10 items-center"
//        >
//          <div className="space-y-6">
//            <h2 className="text-4xl md:text-6xl font-black leading-tight">
//              A Real Journey From Soil to Home
//            </h2>
//            <p className="text-lg leading-9 text-gray-600">
//              Every vegetable passes through a careful process — planting, daily care,
//              irrigation, harvesting, sorting, packaging, and delivery. This section
//              helps users emotionally connect with farmers and trust the freshness
//              of your products.
//            </p>
//            <p className="text-lg leading-9 text-gray-600">
//              Our farmers work every single day to bring premium quality produce.
//              This story-driven section increases user trust and improves brand value.
//            </p>
//          </div>

//          <motion.div
//            whileHover={{ scale: 1.02 }}
//            className="rounded-[2rem] overflow-hidden shadow-2xl"
//          >
//            <video
//              autoPlay
//              muted
//              loop
//              controls
//              playsInline
//              className="w-full h-[300px] md:h-[500px] object-cover"
//            >
//              <source src="/public/video-2.mp4" />
//            </video>
//          </motion.div>
//        </motion.div>
//      </section>

//      {/* Enhanced Animated Gallery */}
//      <section className="py-24 bg-white">
//        <div className="max-w-7xl mx-auto px-4">
//          <motion.h2
//            initial={{ opacity: 0, y: 30 }}
//            whileInView={{ opacity: 1, y: 0 }}
//            viewport={{ once: true }}
//            className="text-4xl md:text-6xl font-black text-center mb-16"
//          >
//            Premium Farm Experience Gallery
//          </motion.h2>

//          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//            {galleryImages.map((img, i) => (
//              <motion.div
//                key={i}
//                initial={{ opacity: 0, y: 40 }}
//                whileInView={{ opacity: 1, y: 0 }}
//                whileHover={{ y: -10, scale: 1.03 }}
//                transition={{ duration: 0.4 }}
//                viewport={{ once: true }}
//                className="overflow-hidden rounded-[2rem] shadow-2xl"
//              >
//                <img
//                  src={img}
//                  alt={`farm-${i}`}
//                  className="w-full h-80 object-cover hover:scale-110 transition-transform duration-700"
//                />
//              </motion.div>
//            ))}
//          </div>
//        </div>
//      </section>

//      {/* Animated CTA */}
//      <section className="py-20 bg-gradient-to-r from-emerald-700 to-lime-600 text-white text-center px-4">
//        <motion.div
//          initial={{ opacity: 0, scale: 0.9 }}
//          whileInView={{ opacity: 1, scale: 1 }}
//          viewport={{ once: true }}
//          className="max-w-4xl mx-auto"
//        >
//          <h2 className="text-4xl md:text-6xl font-black mb-6">
//            Freshness You Can Trust
//          </h2>
//          <p className="text-lg md:text-2xl leading-9 text-white/90">
//            Real farms. Real farmers. Real freshness delivered to every home.
//          </p>
//        </motion.div>
//      </section>
//    </div>
//  );
//}

//import { motion } from "framer-motion";
//import {
//  PlayCircle,
//  Sprout,
//  Tractor,
//  ShieldCheck,
//  Truck,
//  Leaf,
//  Clock3,
//  HeartHandshake,
//} from "lucide-react";

//export default function FarmerJourneyPremiumPage() {
//  const features = [
//    {
//      title: "Farm Fresh",
//      desc: "Directly sourced from trusted farms with same-day harvesting.",
//      icon: <Leaf className="w-6 h-6" />,
//    },
//    {
//      title: "Fast Delivery",
//      desc: "Quick doorstep delivery with freshness guarantee.",
//      icon: <Clock3 className="w-6 h-6" />,
//    },
//    {
//      title: "Trusted Farmers",
//      desc: "Supporting local farmers and sustainable farming.",
//      icon: <HeartHandshake className="w-6 h-6" />,
//    },
//  ];

//  const steps = [
//    {
//      title: "Seed Selection",
//      desc: "Premium quality seeds carefully selected for healthy crop growth.",
//      icon: <Sprout className="w-6 h-6" />,
//      image:
//        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Modern Farming",
//      desc: "Advanced irrigation and organic farming practices.",
//      icon: <Tractor className="w-6 h-6" />,
//      image:
//        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Quality Check",
//      desc: "Each vegetable is sorted and hygiene checked.",
//      icon: <ShieldCheck className="w-6 h-6" />,
//      image:
//        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
//    },
//    {
//      title: "Fresh Delivery",
//      desc: "Fast and secure farm-to-home delivery.",
//      icon: <Truck className="w-6 h-6" />,
//      image:
//        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
//    },
//  ];

//  return (
//    <div className="min-h-screen bg-[#f6faf7] text-gray-900 overflow-hidden">
//      {/* APPLE STYLE HERO */}
//      <section className="relative h-screen flex items-center justify-center">
//        <video
//          autoPlay
//          muted
//          loop
//          playsInline
//          className="absolute inset-0 h-full w-full object-cover"
//        >
//          <source src="/video-1.mp4" />
//        </video>

//        <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />

//        <motion.div
//          initial={{ opacity: 0, y: 40 }}
//          animate={{ opacity: 1, y: 0 }}
//          className="relative z-10 text-center max-w-6xl px-4"
//        >
//          <p className="text-lime-300 tracking-[5px] uppercase font-semibold mb-5">
//            Premium Organic Journey
//          </p>

//          <h1 className="text-3xl md:text-5xl lg:text-7xl font-black text-white leading-tight">
//            Freshness From
//            <span className="block text-lime-300">Farm To Home</span>
//          </h1>

//          <p className="mt-6 text-md md:text-xl text-white/90 max-w-4xl mx-auto leading-9">
//            Experience a beautifully curated farm-to-table journey with fresh,
//            organic produce delivered with trust and care.
//          </p>

//          <button className="mt-8 inline-flex items-center gap-3 bg-white/15 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:bg-white/20 transition">
//            <PlayCircle className="w-5 h-5" />
//            Watch Journey
//          </button>
//        </motion.div>
//      </section>

//      {/* GLASSMORPHISM FEATURE CARDS */}
//      <section className="relative -mt-20 z-20 max-w-7xl mx-auto px-4">
//        <div className="grid md:grid-cols-3 gap-6">
//          {features.map((item, i) => (
//            <motion.div
//              key={i}
//              whileHover={{ y: -8 }}
//              className="backdrop-blur-xl bg-white/70 border border-white/60 rounded-[28px] p-8 shadow-xl"
//            >
//              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5">
//                {item.icon}
//              </div>

//              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
//              <p className="text-gray-600 leading-7">{item.desc}</p>
//            </motion.div>
//          ))}
//        </div>
//      </section>

//      {/* ELEGANT STORY SECTION */}
//      <section className="max-w-7xl mx-auto px-4 py-24 grid lg:grid-cols-2 gap-14 items-center">
//        <motion.div
//          whileHover={{ scale: 1.02 }}
//          className="overflow-hidden rounded-[36px] shadow-2xl"
//        >
//          <img
//            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1400&auto=format&fit=crop"
//            alt="farmer"
//            className="w-full h-[500px] object-cover"
//          />
//        </motion.div>

//        <div>
//          <p className="text-emerald-600 tracking-[4px] uppercase font-semibold mb-4">
//            Farmer Story
//          </p>

//          <h2 className="text-2xl md:text-4xl font-black leading-tight mb-6">
//            Every Harvest
//            <span className="block">Tells A Story</span>
//          </h2>

//          <p className="text-lg text-gray-600 leading-9">
//            Behind every fresh vegetable is the dedication of hardworking
//            farmers who nurture crops from seed to harvest. This premium section
//            builds trust and emotional connection with users.
//          </p>
//        </div>
//      </section>

//      {/* PREMIUM PROCESS SECTION */}
//      <section className="py-24 bg-white">
//        <div className="max-w-7xl mx-auto px-4">
//          <h2 className="text-2xl md:text-4xl font-black text-center mb-16">
//            Journey Process
//          </h2>

//          <div className="grid md:grid-cols-2 gap-8">
//            {steps.map((step, i) => (
//              <motion.div
//                key={i}
//                whileHover={{ y: -8 }}
//                className="group bg-[#fbfdfb] border border-gray-100 rounded-[32px] overflow-hidden shadow-xl"
//              >
//                <div className="overflow-hidden">
//                  <img
//                    src={step.image}
//                    alt={step.title}
//                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-700"
//                  />
//                </div>

//                <div className="p-6">
//                  <div className="flex items-center gap-4 mb-4">
//                    <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
//                      {step.icon}
//                    </div>

//                    <h3 className="text-xl font-bold">{step.title}</h3>
//                  </div>

//                  <p className="text-gray-600 leading-8">{step.desc}</p>
//                </div>
//              </motion.div>
//            ))}
//          </div>
//        </div>
//      </section>

//      {/* PREMIUM VIDEO SHOWCASE */}
//      <section className="py-24 bg-gradient-to-b from-[#f6faf7] to-white">
//        <div className="max-w-6xl mx-auto px-4">
//          <div className="rounded-[40px] overflow-hidden shadow-2xl border border-white/50">
//            <video
//              autoPlay
//              muted
//              loop
//              controls
//              playsInline
//              className="w-full h-[550px] object-cover"
//            >
//              <source src="/video-2.mp4" />
//            </video>
//          </div>

//          <div className="text-center mt-10 max-w-4xl mx-auto">
//            <h2 className="text-teal-300xl md:text-4xl font-black mb-4">
//              Real Freshness, Beautifully Delivered
//            </h2>

//            <p className="text-lg text-gray-600 leading-8">
//              A premium visual experience that builds confidence, trust, and
//              emotional connection with your users.
//            </p>
//          </div>
//        </div>
//      </section>

//      {/* APPLE STYLE CTA */}
//      <section className="py-24 bg-gradient-to-r from-emerald-700 to-lime-600 text-white text-center">
//        <div className="max-w-5xl mx-auto px-4">
//          <h2 className="text-4xl md:text-6xlxl font-black mb-6">
//            Freshness You Can Trust
//          </h2>

//          <p className="text-md md:text-xl text-white/90 leading-9">
//            Premium produce, trusted farmers, and fast delivery designed for
//            modern users.
//          </p>
//        </div>
//      </section>
//    </div>
//  );
//}


import { motion } from "framer-motion";
import {
  PlayCircle,
  Sprout,
  Tractor,
  ShieldCheck,
  Truck,
  Leaf,
  Clock3,
  HeartHandshake,
} from "lucide-react";

export default function FarmerJourneyPremiumPage() {
  const features = [
    {
      title: "Farm Fresh",
      desc: "Directly sourced from trusted farms with same-day harvesting.",
      icon: <Leaf className="w-5 h-5" />,
    },
    {
      title: "Fast Delivery",
      desc: "Quick doorstep delivery with freshness guarantee.",
      icon: <Clock3 className="w-5 h-5" />,
    },
    {
      title: "Trusted Farmers",
      desc: "Supporting local farmers and sustainable farming.",
      icon: <HeartHandshake className="w-5 h-5" />,
    },
  ];

  const steps = [
    {
      title: "Seed Selection",
      desc: "Premium quality seeds carefully selected.",
      icon: <Sprout className="w-5 h-5" />,
      image:
        "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Modern Farming",
      desc: "Advanced organic farming practices.",
      icon: <Tractor className="w-5 h-5" />,
      image:
        "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Quality Check",
      desc: "Carefully inspected for quality.",
      icon: <ShieldCheck className="w-5 h-5" />,
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Fresh Delivery",
      desc: "Fast farm-to-home delivery.",
      icon: <Truck className="w-5 h-5" />,
      image:
        "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6faf7] text-gray-900">

      {/* HERO */}
      <section className="relative h-[68vh] flex items-center justify-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/video-1.mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-4xl px-4"
        >
          <p className="text-lime-300 tracking-[3px] text-sm uppercase mb-3">
            Premium Organic Journey
          </p>

          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white">
            Freshness From
            <span className="block text-lime-300">Farm To Home</span>
          </h1>

          <p className="mt-4 text-sm md:text-lg text-white/90 leading-7">
            Fresh, organic produce delivered with trust and care.
          </p>

          <button className="mt-6 flex items-center gap-2 mx-auto bg-white/20 text-white px-5 py-2 rounded-xl text-sm hover:bg-white/30 transition">
            <PlayCircle className="w-4 h-4" />
            Watch Journey
          </button>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="relative -mt-12 z-20 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-lg border rounded-2xl p-5 shadow-md"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                {item.icon}
              </div>

              <h3 className="text-md font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1400&auto=format&fit=crop"
            className="w-full h-[320px] object-cover"
          />
        </motion.div>

        <div>
          <p className="text-emerald-600 text-sm uppercase mb-2">
            Farmer Story
          </p>

          <h2 className="text-xl md:text-3xl font-bold mb-4">
            Every Harvest Tells A Story
          </h2>

          <p className="text-sm text-gray-600 leading-7">
            Behind every vegetable is the dedication of hardworking farmers.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl md:text-3xl font-bold text-center mb-10">
            Journey Process
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-[#fbfdfb] border rounded-2xl overflow-hidden shadow-md"
              >
                <img
                  src={step.image}
                  className="w-full h-44 object-cover"
                />

                <div className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                      {step.icon}
                    </div>

                    <h3 className="text-md font-semibold">{step.title}</h3>
                  </div>

                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="py-16 bg-[#f6faf7]">
        <div className="max-w-5xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <video
              autoPlay
              muted
              loop
              controls
              className="w-full h-[320px] object-cover"
            >
              <source src="/video-2.mp4" />
            </video>
          </div>

          <div className="text-center mt-6">
            <h2 className="text-lg md:text-2xl font-bold mb-2">
              Real Freshness, Delivered
            </h2>

            <p className="text-sm text-gray-600">
              Clean, premium and trusted experience.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-emerald-700 to-lime-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold mb-3">
            Freshness You Can Trust
          </h2>

          <p className="text-sm md:text-lg text-white/90">
            Premium produce with trusted delivery.
          </p>
        </div>
      </section>
    </div>
  );
}