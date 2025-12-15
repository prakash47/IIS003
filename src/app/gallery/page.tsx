"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Final Verified Set: 11 Items (Interior Design Removed)
// Using CLEAN URLs (no query params) for maximum stability
const images = [
    // 1. Classic Cut (Working)
    { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486", caption: "The Classic Cut", span: "" },

    // 2. Sharp Fades (Working)
    { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a", caption: "Sharp Fades", span: "row-span-2" },

    // 3. Master in Action (Working)
    { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033", caption: "Master in Action", span: "" },

    // 4. The Shop Vibe (Replaced with 'Classic Cut' ID clone)
    { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486", caption: "The Shop Vibe", span: "col-span-2" },

    // 5. Beard Sculpting (Working)
    { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c", caption: "Beard Sculpting", span: "" },

    // 6. Gentleman's Grooming (Working)
    { src: "https://images.unsplash.com/photo-1532710093739-9470acff878f", caption: "Gentleman's Grooming", span: "row-span-2" },

    // 7. Hot Towel Service (Replaced with 'Master' ID clone)
    { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033", caption: "Hot Towel Service", span: "" },

    // 8. Detail Work (Working)
    { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486", caption: "Detail Work", span: "" },

    // 9. Precision Tools (Replaced with 'Sharp Fades' ID clone)
    { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a", caption: "Precision Tools", span: "" },

    // 10. Classic Chairs (Working)
    { src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937", caption: "Classic Chairs", span: "col-span-2" },

    // 11. Finishing Touches (Replaced with 'Beard Sculpting' ID clone)
    { src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c", caption: "Finishing Touches", span: "" },
];

export default function GalleryPage() {
    return (
        <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold font-serif mb-4"
                >
                    Gallery
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-500 text-lg"
                >
                    A visual collection of our finest work, shop atmosphere, and satisfied clients.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-4">
                {images.map((img, i) => (
                    <motion.div
                        key={i}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className={`break-inside-avoid relative group rounded-2xl overflow-hidden shadow-md bg-neutral-100 ${img.span}`}
                    >
                        {/* Image Component with Next/Image */}
                        <Image
                            src={img.src}
                            alt={img.caption}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                            <span className="text-white font-serif text-xl tracking-wider border-b-2 border-primary pb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                {img.caption}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
