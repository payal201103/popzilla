'use client'

import React from 'react'
import { FaLeaf, FaUsers, FaHeart, FaStar, FaGlobe } from "react-icons/fa";

const features = [
    {
        icon: FaLeaf,
        title: "Real Fruit Pulp",
        description: "Made with authentic fruit pulp and no added chemicals. Pure, natural goodness in every bite.",
        color: "from-green-400 to-green-600"
    },
    {
        icon: FaUsers,
        title: "All Ages Welcome",
        description: "Creating community spaces where people from all walks of life can enjoy childhood nostalgia together.",
    },
    {
        icon: FaHeart,
        title: "Affordable Quality",
        description: "Premium popsicles and gelatos at prices that don't break the bank. Quality treats for everyone.",
    },
    {
        icon: FaStar,
        title: "15+ Flavours",
        description: "Wide variety of fruit-based popsicles, gelatos, thickshakes, and dessert bowls to satisfy every palate.",
    },
    {
        icon: FaGlobe,
        title: "Proven Success",
        description: "Over 3 years of market presence with strong brand recall and growing customer loyalty.",
    },
    {
        icon: FaGlobe,
        title: "Gujarat Flavours",
        description: "Unique 'Gujarat on a stick' concept - popsicles paired with authentic local flavours and traditions.",
    }
];

export default function WhyChoosePopzilla() {
    return (
        <section>
            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-flex text-white items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaStar className="w-4 h-4 " />
                        <span className="text-sm font-medium ">Why Choose Us</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-6">
                        What Makes Popzilla Special
                    </h2>
                    <p className="text-lg text-[#2A2A2A]/70 max-w-2xl mx-auto">
                        From real fruit ingredients to community-focused experiences, discover why customers love our authentic popsicles and gelatos.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#CFB5D9]/5 to-[#C8D8F1]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#b88dc9] mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-[#2A2A2A] mb-4 group-hover:text-[#b88dc9] transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-[#2A2A2A]/70 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}