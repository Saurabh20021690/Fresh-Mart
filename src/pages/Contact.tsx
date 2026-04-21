//import { useState } from "react";
//import { motion } from "framer-motion";
//import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
//import Header from "@/components/Header";
//import SemicircleFooter from "@/components/SemicircleFooter";

//export default function ContactPage() {
//  const [form, setForm] = useState({
//    name: "",
//    email: "",
//    message: "",
//  });

//  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//    setForm({ ...form, [e.target.name]: e.target.value });
//  };

//  const handleSubmit = (e: React.FormEvent) => {
//    e.preventDefault();
//    alert("Message sent successfully 🚀");
//    setForm({ name: "", email: "", message: "" });
//  };

//  return (
//    <>
//      <Header />

//      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">
//        {/* HERO */}
//        <section className="relative py-24 text-center overflow-hidden">
//          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498579809087-ef1e558fd1da')] bg-cover bg-center opacity-20" />

//          <motion.div
//            initial={{ opacity: 0, y: 40 }}
//            animate={{ opacity: 1, y: 0 }}
//            transition={{ duration: 0.8 }}
//            className="relative z-10"
//          >
//            <h1 className="text-5xl md:text-6xl font-extrabold text-green-700">
//              Let’s Talk 🌿
//            </h1>
//            <p className="mt-4 text-gray-600 max-w-xl mx-auto text-lg">
//              Questions, bulk orders, partnerships — we’re here for everything.
//            </p>
//          </motion.div>
//        </section>

//        {/* QUICK CONTACT CARDS */}
//        <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 -mt-16">
//          {[
//            { icon: <Phone />, title: "Call Us", desc: "+91 98765 43210" },
//            { icon: <Mail />, title: "Email", desc: "support@janaaifreshmart.com" },
//            { icon: <MapPin />, title: "Location", desc: "Pune, Maharashtra" },
//          ].map((item, i) => (
//            <motion.div
//              key={i}
//              whileHover={{ scale: 1.05 }}
//              className="bg-white p-6 rounded-2xl shadow-xl text-center"
//            >
//              <div className="flex justify-center mb-3 text-green-600">{item.icon}</div>
//              <h3 className="font-bold text-lg">{item.title}</h3>
//              <p className="text-gray-600 text-sm">{item.desc}</p>
//            </motion.div>
//          ))}
//        </section>

//        {/* MAIN SECTION */}
//        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-4 py-20">

//          {/* FORM */}
//          <motion.form
//            initial={{ opacity: 0, x: -50 }}
//            whileInView={{ opacity: 1, x: 0 }}
//            transition={{ duration: 0.6 }}
//            onSubmit={handleSubmit}
//            className="bg-white p-8 rounded-3xl shadow-xl space-y-5"
//          >
//            <h2 className="text-2xl font-bold text-green-700">Send Message</h2>

//            <input
//              type="text"
//              name="name"
//              placeholder="Your Name"
//              value={form.name}
//              onChange={handleChange}
//              required
//              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500"
//            />

//            <input
//              type="email"
//              name="email"
//              placeholder="Your Email"
//              value={form.email}
//              onChange={handleChange}
//              required
//              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500"
//            />

//            <textarea
//              name="message"
//              placeholder="Your Message"
//              value={form.message}
//              onChange={handleChange}
//              required
//              rows={5}
//              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500"
//            />

//            <button
//              type="submit"
//              className="w-full bg-green-600 text-white py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-green-700"
//            >
//              Send Message <Send size={18} />
//            </button>
//          </motion.form>

//          {/* SIDE PANEL */}
//          <motion.div
//            initial={{ opacity: 0, x: 50 }}
//            whileInView={{ opacity: 1, x: 0 }}
//            transition={{ duration: 0.6 }}
//            className="space-y-6"
//          >
//            <div className="bg-white p-6 rounded-3xl shadow-xl">
//              <h3 className="text-xl font-bold text-green-700 mb-2">Why Contact Us?</h3>
//              <ul className="text-gray-600 space-y-2 text-sm">
//                <li>✔ Bulk order discounts</li>
//                <li>✔ Farm sourcing queries</li>
//                <li>✔ Delivery & logistics help</li>
//                <li>✔ Partnerships & collaborations</li>
//              </ul>
//            </div>

//            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-3xl shadow-xl">
//              <h3 className="text-xl font-bold mb-2">Quick Support</h3>
//              <p className="text-sm mb-4">Need instant help? Chat with us.</p>
//              <button className="bg-white text-green-600 px-4 py-2 rounded-full font-bold flex items-center gap-2">
//                WhatsApp Chat <MessageCircle size={16} />
//              </button>
//            </div>
//          </motion.div>
//        </section>

//        {/* MAP */}
//        <section className="max-w-6xl mx-auto px-4 pb-20">
//          <motion.div
//            initial={{ opacity: 0, y: 40 }}
//            whileInView={{ opacity: 1, y: 0 }}
//            className="rounded-3xl overflow-hidden shadow-xl"
//          >
//            <iframe
//              src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
//              className="w-full h-[500px] border-0"
//              loading="lazy"
//            />
//          </motion.div>
//        </section>
//      </div>

//      <SemicircleFooter />
//    </>
//  );
//}


import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import SemicircleFooter from "@/components/SemicircleFooter";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">

        {/* HERO */}
        <section className="relative py-28 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498579809087-ef1e558fd1da')] bg-cover bg-center opacity-20" />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 px-4"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-green-700 leading-tight">
              Let’s Build Something Fresh Together 🌿
            </h1>

            <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg">
              Whether you're a customer, restaurant owner, or farmer — we’re here
              to help you with faster supply, better pricing, and seamless
              experience.
            </p>
          </motion.div>
        </section>

        {/* STATS / TRUST BAR */}
        <section className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 -mt-16">
          {[
            { icon: <Clock />, label: "24hr Delivery" },
            { icon: <ShieldCheck />, label: "Trusted Supply" },
            { icon: <Phone />, label: "Quick Support" },
            { icon: <MapPin />, label: "Local Network" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-2xl shadow-md text-center hover:shadow-lg transition"
            >
              <div className="flex justify-center text-green-600 mb-2">
                {item.icon}
              </div>
              <p className="text-sm font-semibold text-gray-700">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        {/* CONTACT CARDS */}
        <section className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 mt-12">
          {[
            { icon: <Phone />, title: "Call Us", desc: "+91 98765 43210" },
            { icon: <Mail />, title: "Email", desc: "support@janaaifreshmart.com" },
            { icon: <MapPin />, title: "Location", desc: "Pune, Maharashtra" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-3 text-green-600">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* MAIN SECTION */}
        <section className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10 px-4 py-20">

          {/* FORM */}
          <motion.form
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl space-y-6"
          >
            <h2 className="text-2xl font-bold text-green-700">
              Send Message
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500 outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <textarea
              name="message"
              placeholder="Write your message in detail..."
              value={form.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-green-500 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-green-700 transition"
            >
              Send Message <Send size={18} />
            </button>
          </motion.form>

          {/* SIDE PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white p-6 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold text-green-700 mb-3">
                Why Contact Us?
              </h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>✔ Bulk pricing for businesses</li>
                <li>✔ Direct farm sourcing</li>
                <li>✔ Faster logistics support</li>
                <li>✔ Custom supply solutions</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold mb-2">Instant Support</h3>
              <p className="text-sm mb-4">
                Talk to our team instantly on WhatsApp
              </p>

              <button className="bg-white text-green-600 px-4 py-2 rounded-full font-bold flex items-center gap-2 w-full justify-center hover:scale-105 transition">
                WhatsApp Chat <MessageCircle size={16} />
              </button>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-xl">
              <h3 className="text-lg font-bold mb-2">Working Hours</h3>
              <p className="text-gray-600 text-sm">
                Mon - Sat: 8:00 AM - 8:00 PM
              </p>
              <p className="text-gray-600 text-sm">Sunday: Closed</p>
            </div>
          </motion.div>
        </section>

        {/* MAP */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="rounded-3xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[500px] border-0"
              loading="lazy"
            />
          </motion.div>
        </section>

      </div>

      <SemicircleFooter />
    </>
  );
}