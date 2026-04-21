//import Header from "@/components/Header";
//import SemicircleFooter from "@/components/SemicircleFooter";
//import { motion } from "framer-motion";
//import {
//  Star,
//  Quote,
//  PlayCircle,
//  Users,
//  TrendingUp,
//  ShieldCheck,
//} from "lucide-react";

//const testimonials = [
//  {
//    name: "Restaurant Owner",
//    company: "Urban Spice Kitchen",
//    text: "Janaai Fresh Mart helped us streamline our entire vegetable sourcing. Consistent quality and pricing — exactly what we needed.",
//    image:
//      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600",
//  },
//  {
//    name: "Wholesale Buyer",
//    company: "Fresh Bulk Traders",
//    text: "Direct farm sourcing improved our margins significantly. The freshness and timely delivery have transformed our operations.",
//    image:
//      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
//  },
//  {
//    name: "Retail Chain Manager",
//    company: "Daily Basket Stores",
//    text: "Reliable, transparent, and scalable — highly recommended. Their service is professional and highly dependable.",
//    image:
//      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
//  },
//];

//export default function TestimonialsPage() {
//  return (
//    <>
//      <Header />

//      <div className="bg-gray-50 text-gray-800 overflow-hidden">
//        {/* HERO */}
//        <section className="relative py-24 px-6 md:px-12 text-center bg-gradient-to-br from-green-50 to-white">
//          <img
//            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1400"
//            className="absolute inset-0 w-full h-full object-cover opacity-10"
//          />

//          <div className="relative z-10 max-w-5xl mx-auto">
//            <motion.h1
//              initial={{ opacity: 0, y: 40 }}
//              animate={{ opacity: 1, y: 0 }}
//              className="text-4xl md:text-6xl font-bold mb-6"
//            >
//              What Our Customers Say
//            </motion.h1>

//            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
//              Trusted by restaurants, wholesale buyers, and retail chains
//              across cities for quality, transparency, and timely delivery.
//            </p>
//          </div>
//        </section>

//        {/* VIDEO SECTION */}
//        <section className="py-20 px-6 md:px-12 bg-white">
//          <div className="max-w-6xl mx-auto">
//            <div className="grid md:grid-cols-2 gap-10 items-center">
//              <div>
//                <h2 className="text-3xl font-bold mb-5">
//                  Real Stories. Real Growth.
//                </h2>

//                <p className="text-gray-600 leading-relaxed mb-6">
//                  Our customers have seen better pricing, improved freshness,
//                  and reliable sourcing with Janaai Fresh Mart.
//                </p>

//                <div className="space-y-4">
//                  <div className="flex gap-3">
//                    <ShieldCheck className="text-green-600" />
//                    <p>Trusted by 500+ businesses</p>
//                  </div>

//                  <div className="flex gap-3">
//                    <TrendingUp className="text-green-600" />
//                    <p>Improved margins up to 35%</p>
//                  </div>

//                  <div className="flex gap-3">
//                    <Users className="text-green-600" />
//                    <p>Long-term customer partnerships</p>
//                  </div>
//                </div>
//              </div>

//              <div className="relative rounded-3xl overflow-hidden shadow-xl">
//                <video
//                  controls
//                  autoPlay
//                  muted
//                  loop
//                  className="w-full h-[400px] object-cover"
//                >
//                  <source
//                    src="/public/video-1.mp4"
//                    type="video/mp4"
//                  />
//                </video>

//                <div className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg">
//                  <PlayCircle className="text-green-600" />
//                </div>
//              </div>
//            </div>
//          </div>
//        </section>

//        {/* TESTIMONIAL CARDS */}
//        <section className="py-20 px-6 md:px-12 bg-gray-50">
//          <div className="max-w-6xl mx-auto">
//            <h2 className="text-3xl font-bold text-center mb-14">
//              Customer Testimonials
//            </h2>

//            <div className="grid md:grid-cols-3 gap-8">
//              {testimonials.map((item, index) => (
//                <motion.div
//                  key={index}
//                  whileHover={{ y: -8 }}
//                  className="bg-white rounded-3xl shadow-lg overflow-hidden"
//                >
//                  <img
//                    src={item.image}
//                    className="w-full h-72 object-cover"
//                  />

//                  <div className="p-6">
//                    <Quote className="text-green-600 mb-4" />

//                    <p className="text-gray-600 leading-relaxed mb-5">
//                      "{item.text}"
//                    </p>

//                    <div className="border-t pt-4">
//                      <h3 className="font-semibold text-lg">
//                        {item.name}
//                      </h3>

//                      <p className="text-sm text-gray-500">
//                        {item.company}
//                      </p>
//                    </div>
//                  </div>
//                </motion.div>
//              ))}
//            </div>
//          </div>
//        </section>

//        {/* SUCCESS STORIES */}
//        <section className="py-20 px-6 md:px-12 bg-white">
//          <div className="max-w-6xl mx-auto">
//            <h2 className="text-3xl font-bold text-center mb-14">
//              Success Stories
//            </h2>

//            <div className="grid md:grid-cols-2 gap-10">
//              <img
//                src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400"
//                className="rounded-3xl shadow-lg h-[400px] object-cover"
//              />

//              <div className="flex flex-col justify-center">
//                <h3 className="text-2xl font-semibold mb-4">
//                  Helping Businesses Grow Faster
//                </h3>

//                <p className="text-gray-600 leading-relaxed mb-6">
//                  From local restaurants to large retail chains, our sourcing
//                  ecosystem has helped businesses scale operations while
//                  maintaining product quality and cost efficiency.
//                </p>

//                <div className="grid grid-cols-2 gap-6">
//                  <div className="bg-green-50 rounded-2xl p-5">
//                    <h4 className="text-3xl font-bold text-green-600">
//                      500+
//                    </h4>
//                    <p className="text-gray-600">Business Clients</p>
//                  </div>

//                  <div className="bg-green-50 rounded-2xl p-5">
//                    <h4 className="text-3xl font-bold text-green-600">
//                      35%
//                    </h4>
//                    <p className="text-gray-600">Margin Growth</p>
//                  </div>
//                </div>
//              </div>
//            </div>
//          </div>
//        </section>

//        {/* CTA */}
//        <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-green-100 to-green-50 text-center">
//          <h2 className="text-3xl font-bold mb-5">
//            Join Our Growing Network
//          </h2>

//          <p className="text-gray-600 max-w-3xl mx-auto mb-8">
//            Experience reliable sourcing, premium quality, and better margins
//            with Janaai Fresh Mart.
//          </p>

//          <button className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition">
//            Become a Partner
//          </button>
//        </section>
//      </div>

//      <SemicircleFooter />
//    </>
//  );
//}

import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";
import { motion } from "framer-motion";
import {
  Quote,
  PlayCircle,
  Users,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const testimonials = [
  {
    name: "Restaurant Owner",
    company: "Urban Spice Kitchen",
    text: "Janaai Fresh Mart helped us streamline our entire vegetable sourcing. Consistent quality and pricing — exactly what we needed.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600",
  },
  {
    name: "Wholesale Buyer",
    company: "Fresh Bulk Traders",
    text: "Direct farm sourcing improved our margins significantly. The freshness and timely delivery have transformed our operations.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
  },
  {
    name: "Retail Chain Manager",
    company: "Daily Basket Stores",
    text: "Reliable, transparent, and scalable — highly recommended. Their service is professional and highly dependable.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />

      <div className="bg-gradient-to-b from-white via-green-50 to-white text-gray-800 overflow-hidden">

        {/* HERO */}
        <section className="relative py-28 px-6 md:px-12 text-center overflow-hidden">

          {/* Glow Effects */}
          <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-200/30 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-100/40 blur-3xl rounded-full" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="relative z-10 max-w-5xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Trusted by Businesses <br />
              <span className="text-green-600">Across Industries</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Restaurants, wholesalers, and retailers rely on Janaai Fresh Mart
              for quality sourcing, better margins, and reliable delivery.
            </p>
          </motion.div>
        </section>

        {/* VIDEO + FEATURES */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

            {/* TEXT */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              className="space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold">
                Real Stories. Real Growth.
              </motion.h2>

              <motion.p variants={fadeUp} className="text-gray-600 leading-relaxed">
                Our customers achieve better pricing, improved freshness, and
                reliable sourcing with Janaai Fresh Mart.
              </motion.p>

              {/* FEATURES */}
              <div className="space-y-4">
                {[
                  { icon: <ShieldCheck />, text: "Trusted by 500+ businesses" },
                  { icon: <TrendingUp />, text: "Up to 35% margin improvement" },
                  { icon: <Users />, text: "Long-term partnerships" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition"
                  >
                    <div className="bg-green-100 text-green-600 p-2 rounded-lg">
                      {item.icon}
                    </div>
                    <p className="text-gray-700">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* VIDEO */}
            <motion.div variants={fadeUp} className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-r from-green-200 to-emerald-100 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition" />

              <video
                controls
                autoPlay
                muted
                loop
                className="relative w-full h-[350px] md:h-[420px] object-cover rounded-3xl shadow-2xl"
              >
                <source src="http://localhost:8080/video-1.mp4" />
              </video>

              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-3 rounded-full shadow-lg">
                <PlayCircle className="text-green-600" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              What Our Customers Say
            </h2>

            <div className="grid md:grid-cols-3 gap-10">
              {testimonials.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  whileHover={{ y: -10 }}
                  className="relative bg-white/80 backdrop-blur border border-gray-100 rounded-3xl shadow-lg overflow-hidden group"
                >
                  <img
                    src={item.image}
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="p-6 space-y-4">
                    <Quote className="text-green-600" />

                    <p className="text-gray-600 leading-relaxed">
                      "{item.text}"
                    </p>

                    <div className="border-t pt-4">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SUCCESS STATS */}
        <section className="py-24 px-6 md:px-12 bg-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

            <motion.img
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400"
              className="rounded-3xl shadow-2xl h-[420px] object-cover"
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              className="space-y-6"
            >
              <h3 className="text-3xl font-bold">
                Helping Businesses Grow Faster
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Our sourcing ecosystem helps businesses scale while maintaining
                quality and cost efficiency.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "500+", label: "Clients" },
                  { value: "35%", label: "Growth" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-green-50 p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition"
                  >
                    <h4 className="text-3xl font-bold text-green-600">
                      {item.value}
                    </h4>
                    <p className="text-gray-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-28 px-6 md:px-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-500" />
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-white/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-white/10 blur-3xl rounded-full" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="max-w-4xl mx-auto text-center relative z-10 text-white"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Join Our Growing Network
            </h2>

            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Experience better sourcing, premium quality, and improved margins
              with Janaai Fresh Mart.
            </p>

            <button className="bg-white text-green-700 px-8 py-4 rounded-2xl font-semibold shadow-xl hover:scale-105 transition">
              Become a Partner
            </button>
          </motion.div>
        </section>

        <div className="h-10" />
      </div>

      <SemicircleFooter />
    </>
  );
}