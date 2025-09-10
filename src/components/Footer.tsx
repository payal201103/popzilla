'use client'

import React from 'react'
import Link from 'next/link'
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="relative py-16">
            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    <div className="space-y-4">
                        <h3 className="text-4xl font-bold text-[#b88dc9] ">
                            Popzilla
                        </h3>
                        <p className="text-[#2A2A2A]/70 text-sm leading-relaxed">
                            Weaving a tale of flavors with real fruit popsicles and gelatos, creating nostalgic moments for all ages.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/50 backdrop-blur-sm text-[#2A2A2A]/70 hover:text-white hover:bg-[#CFB5D9] transition-all duration-300 hover:scale-110"
                            >
                                <FaFacebook className="w-5 h-5" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/50 backdrop-blur-sm text-[#2A2A2A]/70 hover:text-white hover:bg-[#CFB5D9] transition-all duration-300 hover:scale-110"
                            >
                                <FaInstagram className="w-5 h-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-full bg-white/50 backdrop-blur-sm text-[#2A2A2A]/70 hover:text-white hover:bg-[#CFB5D9] transition-all duration-300 hover:scale-110"
                            >
                                <FaTwitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-[#2A2A2A] mb-4">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link
                                    href="/"
                                    className="text-[#2A2A2A]/70 hover:text-black"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="text-[#2A2A2A]/70 hover:text-black"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/menu"
                                    className="text-[#2A2A2A]/70 hover:text-black"
                                >
                                    Our Menu
                                </Link>
                            </li>
                            {/* <li>
                                <Link
                                    href="/gellary"
                                    className="text-[#2A2A2A]/70 hover:text-black"
                                >
                                    Gallery
                                </Link>
                            </li> */}
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-[#2A2A2A]/70 hover:text-black"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-[#2A2A2A] mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <div className="flex-shrink-0 rounded-full p-2 bg-white/50 backdrop-blur-sm text-[#2A2A2A]/70 hover:text-white hover:bg-[#CFB5D9] transition-all duration-300 hover:scale-110 flex items-center justify-center">
                                    <FaEnvelope className="w-4 h-4" />
                                </div>
                                <a
                                    href="mailto:info@popzilla.com"
                                    className="text-[#2A2A2A]/70 hover:text-[#CFB5D9] transition-colors"
                                >
                                    info@popzilla.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="flex-shrink-0 rounded-full p-2 bg-white/50 backdrop-blur-sm text-[#2A2A2A]/70 hover:text-white hover:bg-[#CFB5D9] transition-all duration-300 hover:scale-110 flex items-center justify-center">
                                    <FaLocationDot className='w-4 h-4' />
                                </div>
                                <div className="text-[#2A2A2A]/70">
                                    Vadodara, Gujarat, India
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-[#2A2A2A] mb-4">Stay Updated</h4>
                        <p className="text-[#2A2A2A]/70 text-sm mb-4">
                            Subscribe for the latest Popzilla updates and exclusive offers!
                        </p>
                        <div className="space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-xl border border-[#CFB5D9]/30 focus:border-[#CFB5D9] focus:outline-none bg-white/60 backdrop-blur-sm text-[#2A2A2A] placeholder-[#2A2A2A]/50"
                            />
                            <button className="w-full px-4 py-3 bg-[#b88dc9] hover:bg-[#F5C07A] text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-black/10">
                    <div className="text-center">
                        <p className="text-sm text-[#2A2A2A]/70">
                            &copy; {new Date().getFullYear()} Popzilla. All rights reserved. Made with ❤️ in Gujarat.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}