// FranchiseOpportunity Component - Fixed Background
'use client'

import React from 'react'
import { FaStore, FaChartLine, FaHandshake, FaGlobe } from "react-icons/fa";

// const investmentDetails = [
//     {
//         icon: FaDollarSign,
//         title: "Factory Setup",
//         cost: "$15,650",
//         description: "Complete factory setup with machinery and equipment",
//         space: "800-1000 sq. ft."
//     },
//     {
//         icon: FaStore,
//         title: "Outlet Setup",
//         cost: "$16,000",
//         description: "Full outlet setup with trendy ambiance and equipment",
//         space: "300-500 sq. ft."
//     },
//     {
//         icon: FaDollarSign,
//         title: "Raw Materials",
//         cost: "$5,500",
//         description: "Initial raw material inventory for smooth operations",
//         space: "Included"
//     }
// ];

const benefits = [
    {
        icon: FaChartLine,
        title: "High Production Capacity",
        description: "200 popsicles per hour, 1600-2000 daily. 10-12 kg gelatos per hour, 100-120 kg daily.",
        highlight: "Proven Productivity"
    },
    {
        icon: FaHandshake,
        title: "Complete Support",
        description: "From setup to training, procurement to marketing - comprehensive hand-holding throughout.",
        highlight: "Full Guidance"
    },
    {
        icon: FaGlobe,
        title: "Market Tested",
        description: "3+ years of successful operations with strong customer recall and growing popularity.",
        highlight: "Established Brand"
    }
];

export default function FranchiseOpportunity() {
    return (
        <section
            className="relative py-20">
            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-flex text-white items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaStore className="w-4 h-4 text-white" />
                        <span className="text-sm font-medium text-white">Franchise Opportunity</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-6">
                        Join the Popzilla Family
                    </h2>
                    <p className="text-lg text-[#2A2A2A]/70 max-w-2xl mx-auto">
                        Partner with us to bring authentic, fruity joy to your community. Complete business support with proven success.
                    </p>
                </div>

                {/* Benefits */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="group bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-[#CFB5D9]/20 hover:bg-gradient-to-br hover:from-[#CFB5D9]/10 hover:to-[#C8D8F1]/10 transition-all duration-500"
                        >
                            <div className="flex flex-col lg:flex-row items-center gap-4 mb-6">
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#b88dc9] group-hover:scale-110 transition-transform duration-300">
                                    <benefit.icon className="w-6 h-6 text-white" />
                                </div>
                                <div className="px-3 py-1 bg-[#C8D8F1]/20 rounded-full">
                                    <span className="text-sm font-medium text-[#2A2A2A]">{benefit.highlight}</span>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-[#2A2A2A] mb-4">
                                {benefit.title}
                            </h3>
                            <p className="text-[#2A2A2A]/70 leading-relaxed">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <button className="inline-flex items-center gap-3 px-10 py-5 bg-[#b88dc9] hover:bg-[#F5C07A] text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
                        <a href="/contact">Start Your Popzilla Journey</a>
                    </button>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-[#CFB5D9]/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#C8D8F1]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </section>
    )
}
