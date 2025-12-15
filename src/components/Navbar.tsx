"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";

export default function Navbar() {
    return (
        <div className="navbar bg-base-100/90 backdrop-blur-xl shadow-md container mx-auto rounded-box mt-4 border border-base-200/50 sticky top-4 z-50">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
                    >
                        <li><Link href="/services">Services</Link></li>
                        <li><Link href="/stylists">Stylists</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                    </ul>
                </div>
                <Link href="/" className="btn btn-ghost text-2xl font-serif flex gap-2 items-center hover:bg-transparent tracking-tight">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.5, type: "spring" }}
                    >
                        <Scissors className="w-8 h-8 text-primary" />
                    </motion.div>
                    The Dapper Scissor
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1">
                    {["Services", "Stylists", "Gallery"].map((item) => (
                        <li key={item}>
                            <Link href={`/${item.toLowerCase()}`} className="text-base font-medium hover:text-primary hover:bg-primary/10 transition-colors duration-300 rounded-lg px-4 py-2">
                                {item}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="navbar-end">
                <Link href="/book" className="btn btn-primary shadow-lg hover:shadow-primary/40 transition-all hover:-translate-y-0.5">Book Appointment</Link>
            </div>
        </div>
    );
}
