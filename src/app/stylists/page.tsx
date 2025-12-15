"use client";

import { motion } from "framer-motion";
import { Instagram, Twitter, Scissors, Mail } from "lucide-react";
import Image from "next/image";

const masterBarbers = [
    {
        name: 'James "The Blade"',
        role: "Master Barber",
        specialty: "Straight Razor Specialist",
        bio: "20 years of experience. A legend in the local grooming scene known for unparalleled precision and classic straight razor shaves.",
        img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2670&auto=format&fit=crop"
    },
    {
        name: 'Sarah "Scissorhands"',
        role: "Creative Director",
        specialty: "Modern Textures & Design",
        bio: "Specialist in modern fades, textures, and trend-setting styles. Sarah leads our creative direction and continuous education.",
        img: "https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=2574&auto=format&fit=crop"
    },
];

const risingTalent = [
    {
        name: 'Michael Chen',
        role: "Senior Barber",
        specialty: "Precision Fades",
        bio: "Precision and patience. Michael ensures every detail is perfect.",
        img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2568&auto=format&fit=crop"
    },
    {
        name: 'David Silva',
        role: "Stylist",
        specialty: "Beard Sculpting",
        bio: "Use the latest techniques to craft the perfect beard shape.",
        img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2670&auto=format&fit=crop"
    },
    {
        name: 'Jessica Lee',
        role: "Junior Stylist",
        specialty: "Classic Cuts",
        bio: "A rising star with a passion for traditional barbering.",
        img: "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?q=80&w=2670&auto=format&fit=crop"
    }
];

export default function StylistsPage() {
    return (
        <div className="container mx-auto px-4 space-y-24">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="badge badge-primary mb-4"
                >
                    THE TEAM
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl font-bold font-serif mb-6"
                >
                    Meet The Masters
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-500 text-lg"
                >
                    The talented hands behind the sharp looks. Our team is dedicated to your confidence, combining decades of experience with modern innovation.
                </motion.p>
            </div>

            {/* Philosophy Section */}
            <motion.section
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-neutral text-neutral-content rounded-3xl p-12 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-12 opacity-10">
                    <Scissors size={200} />
                </div>
                <h2 className="text-3xl font-serif mb-6 relative z-10">Our Philosophy</h2>
                <p className="max-w-3xl mx-auto text-xl font-light italic leading-relaxed relative z-10">
                    "We believe that a haircut is not just a service, but an experience. It is a moment of pause in a busy world, a craft that requires patience, and an art that restores confidence."
                </p>
            </motion.section>

            {/* Master Barbers */}
            <section>
                <h2 className="text-4xl font-serif font-bold mb-12 border-l-8 border-primary pl-6">Master Barbers</h2>
                <div className="grid md:grid-cols-2 gap-12">
                    {masterBarbers.map((stylist, i) => (
                        <motion.div
                            key={stylist.name}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="card lg:card-side bg-base-100 shadow-2xl overflow-hidden border border-base-200 group h-full"
                        >
                            <figure className="lg:w-1/2 relative h-96 lg:h-auto">
                                <Image
                                    src={stylist.img}
                                    alt={stylist.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </figure>
                            <div className="card-body lg:w-1/2 p-8 justify-center">
                                <div className="badge badge-primary badge-outline mb-2">{stylist.specialty}</div>
                                <h2 className="card-title text-3xl font-serif mb-2">{stylist.name}</h2>
                                <h3 className="text-secondary font-bold text-sm uppercase tracking-widest mb-4">{stylist.role}</h3>
                                <p className="text-gray-600 leading-relaxed">{stylist.bio}</p>
                                <div className="card-actions mt-6">
                                    <button className="btn btn-ghost btn-circle hover:bg-primary hover:text-white"><Instagram size={20} /></button>
                                    <button className="btn btn-ghost btn-circle hover:bg-primary hover:text-white"><Twitter size={20} /></button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Rising Talent */}
            <section>
                <h2 className="text-4xl font-serif font-bold mb-12 border-l-8 border-secondary pl-6">Rising Talent</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {risingTalent.map((stylist, i) => (
                        <motion.div
                            key={stylist.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="card bg-base-100 shadow-xl group border border-base-200"
                        >
                            <figure className="h-72 relative overflow-hidden">
                                <Image
                                    src={stylist.img}
                                    alt={stylist.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-serif">{stylist.name}</h2>
                                <div className="badge badge-ghost">{stylist.role}</div>
                                <p className="text-gray-500 text-sm mt-4">{stylist.bio}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Career CTA */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary/5 rounded-3xl p-12 text-center border border-primary/20"
            >
                <h2 className="text-3xl font-serif font-bold mb-4">Join Our Team</h2>
                <p className="max-w-2xl mx-auto text-gray-600 mb-8">
                    Are you a passionate barber or stylist looking to elevate your craft? We are always looking for talent to join our growing family.
                </p>
                <button className="btn btn-primary btn-lg gap-2">
                    <Mail size={20} /> Apply Now
                </button>
            </motion.section>
        </div>
    );
}
