"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const categories = [
    {
        title: "Haircuts & Styling",
        items: [
            { name: "Classic Haircut", price: "$30", description: "Precision shears and clipper cut, finished with a straight razor neck shave and hot towel." },
            { name: "Skin Fade", price: "$35", description: "Seamless fade to skin, expert blending, and styling." },
            { name: "Kids Cut", price: "$25", description: "For the young gentlemen (12 and under)." },
        ]
    },
    {
        title: "Beard & Shave",
        items: [
            { name: "Beard Trim & Sculpt", price: "$20", description: "Expert shaping to compliment your face shape. Includes razor line-up." },
            { name: "Royal Shave", price: "$35", description: "Steps of hot towels, pre-shave oil, straight razor shave, and cooling glaze." },
        ]
    },
    {
        title: "Packages",
        items: [
            { name: "The Gentleman", price: "$55", description: "Haircut + Beard Trim + Shampoo." },
            { name: "The Executive", price: "$75", description: "Haircut + Royal Shave + Facial Massage." },
        ]
    }
];

export default function ServicesPage() {
    return (
        <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h1 className="text-5xl font-bold font-serif mb-4">Our Services</h1>
                <p className="text-gray-500 text-lg">Detailed grooming services tailored to your style. Sit back, relax, and let us take care of the rest.</p>
            </div>

            <div className="flex flex-col gap-16">
                {categories.map((category, catIndex) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: catIndex * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-serif font-bold mb-8 border-l-4 border-primary pl-4">{category.title}</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {category.items.map((service) => (
                                <div key={service.name} className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-all group">
                                    <div className="card-body">
                                        <div className="flex justify-between items-start">
                                            <h3 className="card-title text-xl group-hover:text-primary transition-colors">{service.name}</h3>
                                            <span className="text-xl font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">{service.price}</span>
                                        </div>
                                        <p className="text-gray-500 mt-2 text-sm leading-relaxed">{service.description}</p>
                                        <div className="divider my-2"></div>
                                        <div className="flex items-center gap-2 text-xs font-semibold text-success uppercase tracking-wider">
                                            <Check size={14} /> Available Now
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
