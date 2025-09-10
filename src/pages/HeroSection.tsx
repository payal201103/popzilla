// HeroSection.tsx
'use client'

import React from 'react'
import Link from 'next/link'
import { FaArrowRight, FaHeart, FaStar } from "react-icons/fa";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-[#2A2A2A] overflow-hidden">

            <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                <h1 className="text-5xl md:text-7xl font-extrabold text-[#2A2A2A] leading-tight mb-6 drop-shadow-sm">
                    Taste Your <span className="text-[#8FA88F]">Childhood</span>
                    <br />
                    Again with <span className="text-[#E0A75E]">Popzilla</span>
                </h1>

                <p className="text-lg md:text-xl text-[#2A2A2A]/80 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                    We weave a tale of flavours with our real fruit popsicles and gelatos.
                    Creating warm spaces where families and friends make fruity memories together.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#b88dc9] hover:bg-[#F5C07A] text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                    >
                        Start Your Franchise <FaArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/90 backdrop-blur-sm text-[#2A2A2A] font-semibold border-2 border-[#CFB5D9]/30 hover:border-[#CFB5D9] hover:bg-[#CFB5D9]/10 transition-all duration-300"
                    >
                        Explore Flavours
                    </Link>
                </div>
            </div>
        </section>
    )
}