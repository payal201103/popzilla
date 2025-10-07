'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'


const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`fixed w-full z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6 lg:pt-10 transition-all duration-300 ${isScrolled ? 'pt-2 sm:pt-3 lg:pt-4' : ''}`}>
            <div className={`w-full transition-all duration-300 lg:rounded-full rounded-3xl bg-white/80 backdrop-blur-md`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        <div className="hidden lg:flex items-center space-x-8">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'About Us', href: '/about' },
                                
                            ].map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="relative text-[#2A2A2A]/80 hover:text-[#b88dc9] font-semibold transition-all duration-300 text-base xl:text-lg group py-2"
                                >
                                    {item.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#b88dc9] transition-all duration-300 group-hover:w-full rounded-full"></span>
                                </Link>
                            ))}
                        </div>

                        <div className="hidden lg:block flex-1"></div>

                        {/* Center Logo with padding for blank space */}
                        <Link
                            href="/"
                            className="flex items-center justify-center hover:scale-105 transition-transform duration-300 z-10 px-4"
                        >
                            <div className="relative">
                                <div className="flex items-center justify-center transition-all duration-300">
                                    <div>
                                        <img
                                            src="/logo.png"
                                            alt="Logo"
                                            className="h-24 w-24 lg:h-60 lg:w-60 object-contain"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Link>

                        {/* Spacer to balance the right side */}
                        <div className="hidden lg:block flex-1"></div>

                        <div className="hidden lg:flex items-center space-x-6">
                            {[
                                // { name: 'Gallery', href: '/gallery' },
                                { name: 'Menu', href: '/menu' },
                                { name: 'Contact', href: '/contact' }
                            ].map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="relative text-[#2A2A2A]/80 hover:text-[#b88dc9] font-semibold transition-all duration-300 text-base xl:text-lg group py-2"
                                >
                                    {item.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#b88dc9] transition-all duration-300 group-hover:w-full rounded-full"></span>
                                </Link>
                            ))}

                            <Link
                                href="/contact"
                                className="bg-[#b88dc9] hover:bg-[#F5C07A] text-white px-5 py-2.5 xl:px-6 xl:py-3 rounded-full font-semibold hover:from-[#CFB5D9] hover:to-[#C8D8F1] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap text-sm xl:text-base"
                            >
                                Join Us
                            </Link>

                        </div>

                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden flex flex-col justify-center items-center w-12 h-12 space-y-1.5 p-3 hover:bg-orange-100 rounded-lg transition-colors duration-300 ml-auto"
                            aria-label="Toggle mobile menu"
                        >
                            <span className={`block w-7 h-0.5 bg-orange-600 transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block w-7 h-0.5 bg-orange-600 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-7 h-0.5 bg-orange-600 transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </button>
                    </div>
                </div>

                <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
                    <div className="mx-3 sm:mx-4">
                        <div className="bg-white shadow-md p-4 space-y-1 border border-orange-100 mt-3 rounded-xl">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'About Us', href: '/about' },
                                { name: 'Menu', href: '/menu' },
                                { name: 'Gallery', href: '/gallery' },
                                { name: 'Contact', href: '/contact' }
                            ].map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center space-x-2 text-amber-900 font-medium hover:text-orange-600 hover:bg-orange-50 px-3 py-2.5 rounded-lg transition-all duration-300 transform hover:scale-[1.01] active:scale-95 text-sm"
                                >
                                    <span>{item.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar