'use client'

import React, { useState } from 'react'
import { FaIceCream, FaStore, FaCalendarAlt, FaSearch, FaHeart, FaCamera, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa"

interface GalleryImage {
    id: number;
    title: string;
    description: string;
    url: string;
}

const galleryImages: GalleryImage[] = [
    { id: 1, title: "Strawberry Popsicle", description: "Fresh strawberry popsicle", url: "/product/photo-1.png" },
    { id: 2, title: "Chocolate Gelato", description: "Creamy chocolate gelato", url: "/product/photo-2.png" },
    { id: 3, title: "Mango Sorbet", description: "Tropical mango sorbet", url: "/product/photo-3.png" },
    { id: 4, title: "Vanilla Gelato", description: "Classic vanilla gelato", url: "/product/photo-4.png" },
    { id: 5, title: "Fruit Popsicles", description: "Assorted fruit popsicles", url: "/product/photo-5.png" },
    { id: 6, title: "Gelato Selection", description: "Variety of gelato flavors", url: "/product/photo-6.png" },
    { id: 7, title: "Outlet Interior", description: "Cozy outlet interior", url: "/product/photo-7.png" },
    { id: 8, title: "Outlet Exterior", description: "Vibrant outlet exterior", url: "/product/photo-8.png" },

]

export default function PopzillaGallery() {
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
    const [lightboxIndex, setLightboxIndex] = useState(0)
    const [searchTerm, setSearchTerm] = useState('')

    const filteredImages = galleryImages.filter(image =>
        image.title.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const openLightbox = (index: number): void => {
        setLightboxIndex(index)
        setSelectedImage(filteredImages[index])
    }

    const closeLightbox = () => {
        setSelectedImage(null)
        setLightboxIndex(0)
    }

    const nextImage = () => {
        const nextIndex = (lightboxIndex + 1) % filteredImages.length
        setLightboxIndex(nextIndex)
        setSelectedImage(filteredImages[nextIndex])
    }

    const prevImage = () => {
        const prevIndex = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length
        setLightboxIndex(prevIndex)
        setSelectedImage(filteredImages[prevIndex])
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#CFB5D9]/20 via-white to-[#C8D8F1]/30">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#CFB5D9] to-[#C8D8F1] text-white py-44">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaCamera className="w-4 h-4" />
                        <span className="text-sm font-medium">Visual Journey • Sweet Memories</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                        Our Gallery
                    </h1>
                    <p className="text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
                        Take a visual tour through our delicious creations, vibrant outlets, and memorable events that make Popzilla special.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                {/* Search Bar */}
                <div className="mb-12 max-w-md mx-auto">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search gallery images..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 bg-white/80 backdrop-blur-sm rounded-full border border-[#CFB5D9]/30 focus:border-[#CFB5D9] focus:outline-none focus:ring-4 focus:ring-[#CFB5D9]/20 text-[#2A2A2A] placeholder-[#2A2A2A]/50"
                        />
                        <div className="absolute text-[#2A2A2A]/50 top-5 right-6">
                            <FaSearch />
                        </div>
                    </div>
                </div>

                {/* Gallery Description */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#2A2A2A] mb-4">
                        Sweet Moments Collection
                    </h2>
                    <p className="text-lg text-[#2A2A2A]/70 max-w-2xl mx-auto">
                        Explore our complete collection showcasing delicious popsicles, premium gelatos, vibrant outlets, and memorable events from our journey.
                    </p>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
                    {filteredImages.map((image, index) => (
                        <div
                            key={image.id}
                            onClick={() => openLightbox(index)}
                            className="group relative aspect-square bg-white/90 backdrop-blur-sm rounded-2xl border border-[#CFB5D9]/20 overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:border-[#CFB5D9]/40"
                        >
                            <img
                                src={image.url}
                                alt={image.title}
                                className="w-full h-full object-contain"
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2A2A2A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-4 left-4 right-4">
                                    <p className="text-white font-semibold text-sm">
                                        {image.title}
                                    </p>
                                    <p className="text-white/80 text-xs">
                                        {image.description}
                                    </p>
                                </div>
                            </div>

                            {/* Camera Icon */}
                            <div className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <FaCamera className="w-3 h-3 text-[#CFB5D9]" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                {selectedImage && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors z-10"
                        >
                            <FaTimes className="w-5 h-5" />
                        </button>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevImage}
                            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors z-10"
                        >
                            <FaChevronLeft className="w-5 h-5" />
                        </button>

                        <button
                            onClick={nextImage}
                            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors z-10"
                        >
                            <FaChevronRight className="w-5 h-5" />
                        </button>

                        {/* Image Container */}
                        <div className="max-w-4xl max-h-[80vh] bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden">
                            <img
                                src={selectedImage.url}
                                alt={selectedImage.title}
                                className="w-full h-full object-contain"
                            />
                            <div className="absolute bottom-4 left-4 right-4 text-center text-white">
                                <h3 className="text-2xl font-bold mb-2">
                                    {selectedImage.title}
                                </h3>
                                <p className="text-white/80">
                                    {selectedImage.description}
                                </p>
                            </div>
                        </div>

                        {/* Image Counter */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                            {lightboxIndex + 1} of {filteredImages.length}
                        </div>
                    </div>
                )}

                {/* Gallery Info */}
                <div className="bg-gradient-to-r from-[#CFB5D9]/10 to-[#C8D8F1]/10 rounded-3xl p-8 border border-[#CFB5D9]/20 text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <FaCamera className="w-8 h-8 text-[#CFB5D9]" />
                        <h3 className="text-2xl font-bold text-[#2A2A2A]">Our Visual Story</h3>
                    </div>
                    <p className="text-[#2A2A2A]/70 mb-6 max-w-2xl mx-auto">
                        Browse through our curated collection of 24 images showcasing Popzilla’s delicious popsicles, gelatos, vibrant outlets, and memorable events.
                    </p>
                    <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#CFB5D9]/20">
                            <FaIceCream className="w-6 h-6 text-[#CFB5D9] mb-2 mx-auto" />
                            <h4 className="font-bold text-sm mb-1">Product Photos</h4>
                            <p className="text-xs text-[#2A2A2A]/60">Popsicles & Gelatos</p>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#CFB5D9]/20">
                            <FaStore className="w-6 h-6 text-[#C8D8F1] mb-2 mx-auto" />
                            <h4 className="font-bold text-sm mb-1">Outlet Images</h4>
                            <p className="text-xs text-[#2A2A2A]/60">Interior & Exterior</p>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#CFB5D9]/20">
                            <FaCalendarAlt className="w-6 h-6 text-[#A9C4A8] mb-2 mx-auto" />
                            <h4 className="font-bold text-sm mb-1">Event Photos</h4>
                            <p className="text-xs text-[#2A2A2A]/60">Festivals & Shows</p>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-[#CFB5D9]/20">
                            <FaHeart className="w-6 h-6 text-[#F5C07A] mb-2 mx-auto" />
                            <h4 className="font-bold text-sm mb-1">Behind Scenes</h4>
                            <p className="text-xs text-[#2A2A2A]/60">Making Process</p>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <div className="bg-gradient-to-r from-[#CFB5D9] to-[#C8D8F1] rounded-3xl p-12 text-white">
                        <h3 className="text-3xl font-bold mb-6">
                            Loved What You Saw?
                        </h3>
                        <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                            Visit our outlets to experience these delicious treats in person, or explore our franchise opportunities to bring Popzilla to your city!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="inline-flex items-center gap-3 px-8 py-4 bg-[#b88dc9] hover:bg-[#F5C07A] text-white font-semibold rounded-full transition-all duration-300">
                                <FaHeart className="w-5 h-5" />
                                Join Our Journey
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}