'use client'

import React, { useState } from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div>
            <section className="relative min-h-screen flex items-center justify-center">
                <div className="relative z-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                        <div className="inline-flex items-center text-white gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                            <FaEnvelope className="w-4 h-4" />
                            <span className="text-sm font-medium">Get in Touch</span>
                        </div>
                        <h1 className="text-5xl text-black md:text-7xl font-bold mb-6">
                            Contact Popzilla
                        </h1>
                        <p className="text-lg sm:text-xl text-[#2A2A2A]/80 opacity-90 max-w-2xl mx-auto">
                            Reach out for inquiries about our popsicles, gelatos, or franchise opportunities. We are here to help!
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative">
                <div className="relative z-10 max-w-7xl py-10 mx-auto px-6">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl font-bold text-[#2A2A2A]">
                            Get in Touch
                        </h1>
                        <p className="text-[#2A2A2A]/70 mt-4 max-w-2xl mx-auto">
                            We would love to hear from you! Whether you have questions about our products, want to provide feedback, or are interested in franchise opportunities, feel free to reach out.
                        </p>
                    </div>

                    {/* Contact Grid */}
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 transition-all duration-500 hover:shadow-xl">
                                <div className="relative z-10 flex items-start gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl  bg-[#b88dc9]">
                                        <FaMapMarkerAlt className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#2A2A2A] mb-2">Our Location</h3>
                                        <p className="text-[#2A2A2A]/70">Vadodara, Gujarat, India</p>
                                    </div>
                                </div>
                            </div>

                            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 transition-all duration-500 hover:shadow-xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#CFB5D9]/5 to-[#C8D8F1]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="relative z-10 flex items-start gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#b88dc9]">
                                        <FaPhoneAlt className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#2A2A2A] mb-2">Call Us</h3>
                                        <p className="text-[#2A2A2A]/70">+91-XXX-XXXXXXX </p>
                                    </div>
                                </div>
                            </div>

                            <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 transition-all duration-500 hover:shadow-xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#CFB5D9]/5 to-[#C8D8F1]/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="relative z-10 flex items-start gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#b88dc9]">
                                        <FaEnvelope className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#2A2A2A] mb-2">Email Us</h3>
                                        <p className="text-[#2A2A2A]/70">info@popzilla.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-[#CFB5D9]/20 shadow-xl">
                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-[#2A2A2A]/70 mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-[#CFB5D9]/20 focus:border-[#CFB5D9] focus:outline-none bg-white/50 transition-colors"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-[#2A2A2A]/70 mb-2">Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-[#CFB5D9]/20 focus:border-[#CFB5D9] focus:outline-none bg-white/50 transition-colors"
                                        placeholder="Enter your email"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-[#2A2A2A]/70 mb-2">Your Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-[#CFB5D9]/20 focus:border-[#CFB5D9] focus:outline-none bg-white/50 transition-colors"
                                        placeholder="Tell us about your inquiry"
                                    />
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#b88dc9] hover:bg-[#F5C07A] text-white font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                                >
                                    Send Message <FaArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}