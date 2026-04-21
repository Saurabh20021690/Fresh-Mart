//import SemicircleFooter from "@/components/SemicircleFooter";
//import  Header from "@/components/Header";
//import { motion } from "framer-motion";
//import {
//  Utensils,
//  Warehouse,
//  Store,
//  CheckCircle,
//  ArrowRight,
//} from "lucide-react";

//const fadeUp = {
//  hidden: { opacity: 0, y: 40 },
//  show: { opacity: 1, y: 0 },
//};

//const stagger = {
//  show: {
//    transition: { staggerChildren: 0.2 },
//  },
//};

//export default function CaseStudiesPage() {
//  return (
//    <>
//    <Header />
//    <div className="bg-white text-gray-800 overflow-hidden">

//      {/* HERO */}
//      <section className="relative py-20 px-6 md:px-12 text-center bg-gradient-to-br from-green-100 to-white">
//        <motion.div
//          variants={fadeUp}
//          initial="hidden"
//          animate="show"
//          className="max-w-4xl mx-auto"
//        >
//          <h1 className="text-3xl md:text-5xl font-bold mb-6">
//            Case Studies
//          </h1>

//          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
//            Real-world success stories showcasing how businesses transformed
//            their sourcing, reduced costs, and improved efficiency with
//            Janaai Fresh Mart.
//          </p>
//        </motion.div>

//        <img
//          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
//          className="absolute inset-0 w-full h-full object-cover opacity-10"
//        />
//      </section>

//      {/* CASE STUDIES */}
//      <section className="py-20 px-6 md:px-12">
//        <div className="max-w-6xl mx-auto space-y-20">

//          {[
//            {
//              title: "Restaurant Chain",
//              icon: <Utensils />,
//              challenge:
//                "High procurement costs and inconsistent product quality across multiple locations.",
//              solution:
//                "Implemented bulk sourcing through Janaai Fresh Mart with scheduled and reliable deliveries.",
//              results: [
//                "18% reduction in procurement costs",
//                "Improved consistency in product quality",
//                "Reduced dependency on multiple vendors",
//              ],
//              img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1400&auto=format&fit=crop",
//              reverse: false,
//            },
//            {
//              title: "Wholesale Distributor",
//              icon: <Warehouse />,
//              challenge:
//                "Frequent supply delays and unreliable sourcing affecting operations.",
//              solution:
//                "Shifted to direct farm sourcing combined with optimized logistics management.",
//              results: [
//                "30% faster delivery timelines",
//                "Stable and predictable inventory availability",
//                "Significant increase in operational efficiency",
//              ],
//              img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop",
//              reverse: true,
//            },
//            {
//              title: "Retail Store",
//              icon: <Store />,
//              challenge:
//                "High wastage levels and inconsistent freshness of products.",
//              solution:
//                "Adopted graded supply system with demand-based procurement strategy.",
//              results: [
//                "Reduced wastage across inventory",
//                "Improved shelf life of products",
//                "Enhanced customer satisfaction and repeat purchases",
//              ],
//             img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop",
//              reverse: false,
//            },
//          ].map((caseStudy, i) => (
//            <motion.div
//              key={i}
//              variants={fadeUp}
//              initial="hidden"
//              whileInView="show"
//              className="grid md:grid-cols-2 gap-10 items-center"
//            >
//              {/* IMAGE */}
//              <motion.img
//                src={caseStudy.img}
//                className="w-full h-80 object-cover rounded-2xl shadow-lg"
//              />

//              {/* CONTENT */}
//              <div className="space-y-5">

//                <div className="flex items-center gap-3 text-green-600">
//                  {caseStudy.icon}
//                  <h2 className="text-xl md:text-2xl font-semibold">
//                    {caseStudy.title}
//                  </h2>
//                </div>

//                {/* CHALLENGE */}
//                <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
//                  <p className="text-sm font-semibold text-red-600 mb-1">
//                    Challenge
//                  </p>
//                  <p className="text-gray-600 text-sm">
//                    {caseStudy.challenge}
//                  </p>
//                </div>

//                {/* SOLUTION */}
//                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
//                  <p className="text-sm font-semibold text-blue-600 mb-1">
//                    Solution
//                  </p>
//                  <p className="text-gray-600 text-sm">
//                    {caseStudy.solution}
//                  </p>
//                </div>

//                {/* RESULTS */}
//                <div className="bg-green-50 border border-green-100 p-4 rounded-xl">
//                  <p className="text-sm font-semibold text-green-600 mb-2">
//                    Result
//                  </p>

//                  <ul className="space-y-2">
//                    {caseStudy.results.map((res, idx) => (
//                      <li
//                        key={idx}
//                        className="flex items-start gap-2 text-sm text-gray-700"
//                      >
//                        <CheckCircle className="text-green-600 w-4 h-4 mt-1" />
//                        {res}
//                      </li>
//                    ))}
//                  </ul>
//                </div>

//              </div>
//            </motion.div>
//          ))}
//        </div>
//      </section>

//      {/* CTA */}
//      <section className="py-20 px-6 md:px-12 text-center bg-gradient-to-r from-green-50 to-green-100">
//        <motion.div
//          variants={fadeUp}
//          initial="hidden"
//          whileInView="show"
//          className="max-w-3xl mx-auto"
//        >
//          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
//            Want to Achieve Similar Results?
//          </h2>

//          <p className="text-gray-600 mb-6">
//            Partner with Janaai Fresh Mart and transform your sourcing
//            operations with efficiency, transparency, and reliability.
//          </p>

//          <button className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition flex items-center gap-2 mx-auto">
//            Get Started <ArrowRight size={18} />
//          </button>
//        </motion.div>
//      </section>

//      <div className="h-10" />
//    </div>
//    <SemicircleFooter />
//    </>
//  );
//}


import SemicircleFooter from "@/components/SemicircleFooter";
import Header from "@/components/Header";
import { motion } from "framer-motion";
import {
  Utensils,
  Warehouse,
  Store,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const stagger = {
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const stats = [
  {
    icon: <TrendingUp size={22} />,
    title: "30% Faster",
    desc: "Delivery timelines improved",
  },
  {
    icon: <Clock3 size={22} />,
    title: "Reliable Supply",
    desc: "Always on-time operations",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Quality Assured",
    desc: "Consistent product freshness",
  },
];

const caseStudies = [
  {
    title: "Restaurant Chain",
    icon: <Utensils />,
    challenge:
      "High procurement costs and inconsistent product quality across multiple locations.",
    solution:
      "Implemented bulk sourcing through Janaai Fresh Mart with scheduled and reliable deliveries.",
    results: [
      "18% reduction in procurement costs",
      "Improved consistency in product quality",
      "Reduced dependency on multiple vendors",
    ],
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Wholesale Distributor",
    icon: <Warehouse />,
    challenge:
      "Frequent supply delays and unreliable sourcing affecting operations.",
    solution:
      "Shifted to direct farm sourcing combined with optimized logistics management.",
    results: [
      "30% faster delivery timelines",
      "Stable and predictable inventory availability",
      "Significant increase in operational efficiency",
    ],
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1400&auto=format&fit=crop",
  },
  {
    title: "Retail Store",
    icon: <Store />,
    challenge:
      "High wastage levels and inconsistent freshness of products.",
    solution:
      "Adopted graded supply system with demand-based procurement strategy.",
    results: [
      "Reduced wastage across inventory",
      "Improved shelf life of products",
      "Enhanced customer satisfaction and repeat purchases",
    ],
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Header />

      <div className="bg-gradient-to-b from-white via-green-50 to-white overflow-hidden text-gray-800">

        {/* HERO */}
        <section className="relative py-24 px-6 md:px-12">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="space-y-6"
            >
              <p className="text-green-600 font-semibold tracking-wide uppercase text-sm">
                Proven Success Stories
              </p>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Case Studies That Show
                <span className="block text-green-600">
                  Measurable Growth
                </span>
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Explore how real businesses transformed sourcing,
                reduced wastage, and improved efficiency with
                Janaai Fresh Mart.
              </p>

              <button className="group bg-green-600 text-white px-7 py-4 rounded-2xl shadow-lg hover:bg-green-700 transition flex items-center gap-2">
                Explore Stories
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />
              </button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
                className="rounded-3xl shadow-2xl h-[420px] w-full object-cover"
              />

              <div className="absolute -bottom-8 left-6 right-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white/90 backdrop-blur-lg shadow-lg rounded-2xl p-4 border border-white"
                  >
                    <div className="text-green-600 mb-2">{item.icon}</div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CASE STUDIES */}
        <section className="py-28 px-6 md:px-12">
          <div className="max-w-7xl mx-auto space-y-28">

            {caseStudies.map((caseStudy, i) => (
              <motion.div
                key={i}
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-14 items-center ${
                  i % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <motion.div variants={fadeUp} className="group relative">
                  <img
                    src={caseStudy.img}
                    className="w-full h-[380px] rounded-3xl object-cover shadow-xl group-hover:scale-[1.02] transition duration-500"
                  />

                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/20 to-transparent" />
                </motion.div>

                {/* CONTENT */}
                <motion.div variants={fadeUp} className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                      {caseStudy.icon}
                    </div>
                    <h2 className="text-3xl font-semibold">
                      {caseStudy.title}
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                      <p className="text-red-500 font-semibold text-sm mb-2 uppercase">
                        Challenge
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {caseStudy.challenge}
                      </p>
                    </div>

                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                      <p className="text-blue-500 font-semibold text-sm mb-2 uppercase">
                        Solution
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {caseStudy.solution}
                      </p>
                    </div>

                    <div className="p-5 bg-white rounded-2xl shadow-sm border border-gray-100">
                      <p className="text-green-500 font-semibold text-sm mb-3 uppercase">
                        Results
                      </p>

                      <ul className="space-y-3">
                        {caseStudy.results.map((res, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-gray-700"
                          >
                            <CheckCircle className="text-green-600 w-5 h-5 mt-0.5" />
                            {res}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 md:px-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="max-w-5xl mx-auto bg-gradient-to-r from-green-600 to-green-500 rounded-[32px] p-10 md:p-16 text-white text-center shadow-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Build Your Success Story?
            </h2>

            <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
              Join businesses that trust Janaai Fresh Mart for
              smarter sourcing, faster delivery, and reliable quality.
            </p>

            <button className="bg-white text-green-600 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Get Started Today
            </button>
          </motion.div>
        </section>
      </div>

      <SemicircleFooter />
    </>
  );
}