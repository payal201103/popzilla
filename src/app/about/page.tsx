'use client'

import React, { useState } from 'react'
import { FaHeart, FaLeaf, FaUsers, FaStar, FaRocket, FaHandshake, FaAward, FaGlobe, FaQuoteLeft, FaIceCream, FaChartLine } from "react-icons/fa";

const milestones = [
    {
        year: "2021",
        title: "The Beginning",
        description: "Deepak quit his comfortable job to chase the dream of creating memorable fruity experiences",
        icon: FaRocket
    },
    {
        year: "2022",
        title: "First Outlet",
        description: "Launched our first outlet in Gujarat with real fruit popsicles and no chemicals policy",
        icon: FaIceCream
    },
    {
        year: "2023",
        title: "Community Growth",
        description: "Expanded to multiple locations, building warm spaces for families and friends",
        icon: FaUsers
    },
    {
        year: "2024",
        title: "Festival Success",
        description: "Huge success at Taste of Vadodara - the biggest food festival with repeat customers",
        icon: FaAward
    },
    {
        year: "2025",
        title: "Global Vision",
        description: "Expanding globally with franchise opportunities, bringing Popzilla to the world",
        icon: FaGlobe
    }
];

const values = [
    {
        icon: FaLeaf,
        title: "Pure & Natural",
        description: "We use only real fruit pulp with no added chemicals or artificial flavors. Every bite is authentic and healthy.",
        gradient: "from-green-400 to-green-600"
    },
    {
        icon: FaHeart,
        title: "Community First",
        description: "Creating warm spaces where people of all ages can come together and relive precious childhood memories.",
        gradient: "from-pink-400 to-pink-600"
    },
    {
        icon: FaUsers,
        title: "Inclusive Joy",
        description: "Who says only kids enjoy popsicles? We welcome all ages and walks of life with equal enthusiasm.",
        gradient: "from-blue-400 to-blue-600"
    },
    {
        icon: FaStar,
        title: "Quality Promise",
        description: "High-quality products at affordable prices - making premium treats accessible to everyone in the community.",
        gradient: "from-yellow-400 to-orange-500"
    }
];

export default function AboutUsPage() {
    const [activeFounder, setActiveFounder] = useState('deepak');

    return (
        <div className="min-h-screen">
            <section className="relative min-h-screen overflow-hidden flex items-center justify-center">
                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <div className="inline-flex text-white items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaHeart className="w-4 h-4" />
                        <span className="text-sm font-medium">Our Story</span>
                    </div>
                    <h1 className="text-5xl text-black md:text-7xl font-bold mb-6">
                        About Popzilla
                    </h1>
                    <p className="text-xl text-[#2A2A2A]/80 md:text-2xl opacity-90 max-w-4xl mx-auto leading-relaxed">
                        We weave a tale of flavours and aim to create warm spaces for communities, families and friends of all ages to experience a walk down memory lane with our real fruit popsicles.
                    </p>
                </div>
                <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </section>

            {/* Mission Section */}
            <section className="relative py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-[#CFB5D9]/20 shadow-2xl">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-[#2A2A2A] mb-6">
                                Our Mission
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-[#2A2A2A] mb-4">Making Eating Fruits Exciting for Kids</h3>
                                <p className="text-lg text-[#2A2A2A]/70 leading-relaxed mb-6">
                                    Popzilla was started with a mission to make eating fruits more exciting for kids! We believe that healthy eating should never be boring - that's why we transform real fruits into delightful popsicles and gelatos that children absolutely love.
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-[#CFB5D9] to-[#C8D8F1] rounded-full flex items-center justify-center">
                                        <FaLeaf className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="font-semibold text-[#2A2A2A]">100% Real Fruit • No Chemicals • Pure Joy</span>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-[#CFB5D9]/10 to-[#C8D8F1]/20 rounded-2xl p-8">
                                <h4 className="text-xl font-bold text-[#2A2A2A] mb-4">Why We Started</h4>
                                <div className="space-y-4 text-[#2A2A2A]/70">
                                    <div className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-[#CFB5D9] rounded-full flex items-center justify-center mt-1">
                                            <span className="text-white text-xs">✓</span>
                                        </div>
                                        <span>Make healthy eating fun and exciting for children</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-[#C8D8F1] rounded-full flex items-center justify-center mt-1">
                                            <span className="text-white text-xs">✓</span>
                                        </div>
                                        <span>Bring back nostalgic childhood memories for adults</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-[#A9C4A8] rounded-full flex items-center justify-center mt-1">
                                            <span className="text-white text-xs">✓</span>
                                        </div>
                                        <span>Create community spaces for families and friends</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Founders Section */}
            <section className="relative py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-6">
                            Meet Our Founders
                        </h2>
                        <p className="text-lg text-[#2A2A2A]/70 max-w-2xl mx-auto">
                            Two passionate entrepreneurs with complementary skills and a shared vision for bringing joy through authentic flavors.
                        </p>
                    </div>

                    {/* Founder Selection */}
                    <div className="flex justify-center gap-4 mb-12">
                        <button
                            onClick={() => setActiveFounder('deepak')}
                            className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${activeFounder === 'deepak'
                                ? 'bg-[#b88dc9] text-white shadow-xl'
                                : 'bg-white/80 text-[#2A2A2A] border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40'
                                }`}
                        >
                            Meet Deepak
                        </button>
                        <button
                            onClick={() => setActiveFounder('kunal')}
                            className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${activeFounder === 'kunal'
                                ? 'bg-[#b88dc9] text-white shadow-xl'
                                : 'bg-white/80 text-[#2A2A2A] border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40'
                                }`}
                        >
                            Meet Kunal
                        </button>
                    </div>

                    {/* Founder Profiles */}
                    <div className="relative">
                        {activeFounder === 'deepak' && (
                            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 border border-[#CFB5D9]/20 shadow-2xl animate-fadeIn">
                                <div className="grid md:grid-cols-2 gap-12 items-center">
                                    <div className="text-center">
                                        <div className="w-48 h-48 mx-auto mb-8 bg-gradient-to-br from-[#CFB5D9] to-[#C8D8F1] rounded-full flex items-center justify-center shadow-2xl">
                                            <span className="text-6xl font-bold text-white">D</span>
                                        </div>
                                        <h3 className="text-3xl font-bold text-[#2A2A2A] mb-2">Deepak</h3>
                                        <p className="text-[#b88dc9] font-semibold">Co-Founder & Visionary</p>
                                    </div>

                                    <div>
                                        <div className="mb-8">
                                            <FaQuoteLeft className="w-12 h-12 text-[#CFB5D9] mb-4" />
                                            <blockquote className="text-2xl font-medium text-[#2A2A2A] leading-relaxed mb-6">
                                                "I quit a comfortable job to build a brand that I truly believe in. Through Popzilla, we intend to serve popsicles of the highest quality and create fruity memories with our customers!"
                                            </blockquote>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                {/* <FaHeart className="w-5 h-5 text-[#CFB5D9]" /> */}
                                                <span className="text-[#2A2A2A]">Passionate about quality and customer experience</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                {/* <FaRocket className="w-5 h-5 text-[#C8D8F1]" /> */}
                                                <span className="text-[#2A2A2A]">Risk-taker who left corporate comfort for entrepreneurship</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                {/* <FaStar className="w-5 h-5 text-[#F5C07A]" /> */}
                                                <span className="text-[#2A2A2A]">Committed to creating memorable experiences</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeFounder === 'kunal' && (
                            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 border border-[#CFB5D9]/20 shadow-2xl animate-fadeIn">
                                <div className="grid md:grid-cols-2 gap-12 items-center">
                                    <div className="text-center">
                                        <div className="w-48 h-48 mx-auto mb-8 bg-gradient-to-br from-[#C8D8F1] to-[#A9C4A8] rounded-full flex items-center justify-center shadow-2xl">
                                            <span className="text-6xl font-bold text-white">K</span>
                                        </div>
                                        <h3 className="text-3xl font-bold text-[#2A2A2A] mb-2">Kunal</h3>
                                        <p className="text-[#b88dc9] font-semibold">Co-Founder & Business Expert</p>
                                    </div>

                                    <div>
                                        <div className="mb-8">
                                            <FaQuoteLeft className="w-12 h-12 text-[#C8D8F1] mb-4" />
                                            <blockquote className="text-2xl font-medium text-[#2A2A2A] leading-relaxed mb-6">
                                                "I love building businesses and my entrepreneurial journey started ten years ago in the garment manufacturing industry and later in the FMCG sector with a successful franchise of La Pinoz."
                                            </blockquote>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <FaChartLine className="w-5 h-5 text-[#C8D8F1]" />
                                                <span className="text-[#2A2A2A]">10+ years of entrepreneurial experience</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <FaHandshake className="w-5 h-5 text-[#A9C4A8]" />
                                                <span className="text-[#2A2A2A]">Proven success in FMCG and franchise operations</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <FaGlobe className="w-5 h-5 text-[#F5C07A]" />
                                                <span className="text-[#2A2A2A]">Expert in scaling businesses and market expansion</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            {/* <section className="py-20 bg-gradient-to-r from-[#CFB5D9] to-[#C8D8F1]">
                <div className="max-w-4xl mx-auto px-6 text-center text-white">
                    <h2 className="text-4xl font-bold mb-6">
                        Join the Popzilla Family
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Whether you're looking for delicious treats or a business opportunity, we'd love to have you as part of our growing community.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="inline-flex items-center gap-3 px-8 py-4 bg-[#b88dc9] hover:bg-[#F5C07A] text-white font-semibold rounded-full hover:scale-105 transition-all duration-300">
                            <FaHandshake className="w-5 h-5" />
                            Franchise With Us
                        </button>
                    </div>
                </div>
            </section> */}
        </div>
    )
}