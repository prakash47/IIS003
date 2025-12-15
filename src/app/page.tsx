"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Clock, Award } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-neutral-900 z-0">
          {/* Darker Overlay for text contrast */}
          <div className="absolute inset-0 bg-black/70 z-10"></div>
          {/* Background Image Placeholder */}
          <div className="w-full h-full opacity-60 bg-[url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center animate-pulse-slow"></div>
        </div>

        <div className="relative z-20 container mx-auto px-8 max-w-2xl text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
          >
            <motion.div variants={fadeIn} className="badge badge-primary badge-lg mb-4 text-white font-bold tracking-wider">EST. 2024</motion.div>
            <motion.h1 variants={fadeIn} className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-tight">
              Sharp Looks <br /> <span className="text-primary-content text-stroke">Modern Style</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl mb-8 text-gray-200 leading-relaxed font-light">
              Where traditional grooming meets contemporary aesthetics. Experience the art of the perfect cut in an atmosphere of luxury.
            </motion.p>
            <motion.div variants={fadeIn} className="flex gap-4">
              <Link href="/book" className="btn btn-primary btn-lg rounded-full px-8 shadow-glow hover:scale-105 transition-transform">Book Now</Link>
              <Link href="/services" className="btn btn-outline btn-lg text-white rounded-full px-8 hover:bg-white/20">View Services</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            { icon: ShieldCheck, title: "Master Barbers", text: "Expertly trained professionals with years of experience." },
            { icon: Clock, title: "Precision Timing", text: "We respect your time. Appointments run on schedule." },
            { icon: Award, title: "Premium Products", text: "Only the finest grooming products for your hair and skin." },
          ].map((feature, i) => (
            <div key={i} className="card bg-base-100 shadow-xl border border-base-200 hover:border-primary/50 transition-colors group p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2 font-serif">{feature.title}</h3>
              <p className="text-gray-500">{feature.text}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-neutral text-neutral-content py-20 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-serif mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Alex R.", text: "Best haircut I've had in years. The attention to detail is unmatched.", rating: 5 },
              { name: "David M.", text: "Great atmosphere and professional service. The hot towel shave is a must.", rating: 5 },
              { name: "James L.", text: "Finally found a barber who understands exactly what I want. Highly recommended!", rating: 5 }
            ].map((review, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="card bg-base-100/10 backdrop-blur-sm border border-white/10 p-8 text-left"
              >
                <div className="flex gap-1 mb-4 text-warning">
                  {[...Array(review.rating)].map((_, j) => <Star key={j} fill="currentColor" size={16} />)}
                </div>
                <p className="italic mb-6 opacity-90">"{review.text}"</p>
                <div className="font-bold flex items-center gap-3">
                  <div className="avatar placeholder">
                    <div className="bg-neutral-focus text-neutral-content rounded-full w-8">
                      <span>{review.name[0]}</span>
                    </div>
                  </div>
                  {review.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
