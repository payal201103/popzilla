'use client'

import React, { useState } from 'react'
import { FaIceCream, FaSearch, FaLeaf, FaHeart, FaStar, FaMapMarkerAlt } from 'react-icons/fa'
import { CgIcecream } from 'react-icons/cg'
import { CiCoffeeCup } from 'react-icons/ci'
import { LuIceCreamBowl } from 'react-icons/lu'
import { IconType } from 'react-icons'

// Move interfaces outside the component for better organization
interface MenuItem {
    name: string
    price: string
    description: string
    image?: string
    popular?: boolean
}

interface MenuCategory {
    id: string
    name: string
    icon: IconType
    gradient: string
    description: string
    items: MenuItem[]
}

const menuCategories: MenuCategory[] = [
    {
        id: 'popsicles',
        name: 'Fruit Popsicles',
        icon: CgIcecream,
        gradient: 'from-[#CFB5D9] to-[#C8D8F1]',
        description: 'Refreshing fruit-based popsicles made with natural ingredients',
        items: [
            {
                name: 'Coconut Cream',
                price: '₹32',
                description: 'Rich coconut flavor with real coconut pieces',
                image: '/product/Coconut.png',
                popular: true,
            },
            {
                name: 'Mango Mania',
                price: '₹30',
                description: 'Juicy mango delight with tropical sweetness',
                image: '/product/AlphansoMango.png',
            },
            {
                name: 'Pineapple Paradise',
                price: '₹28',
                description: 'Refreshing pineapple with tangy pulp',
                image: '/product/Pineapple-1.png',
            },

            {
                name: 'Lychee Bliss',
                price: '₹32',
                description: 'Delicate lychee with a floral sweetness',
                image: '/product/Litchi.png',
                popular: true,
            },
            {
                name: 'Kiwi Twist',
                price: '₹30',
                description: 'Tangy kiwi with crunchy seeds',
                image: '/product/Kiwi.png',
            },
            {
                name: 'Guava Delight',
                price: '₹26',
                description: 'Sweet and tropical guava flavor',
                image: '/product/Guava.png',
            },
            {
                name: 'Jamun Joy',
                price: '₹28',
                description: 'Rich jamun flavor with a hint of tartness',
                image: '/product/Jamoon.png',
            },
            {
                name: 'Tender Coconut',
                price: '₹30',
                description: 'Refreshing tender coconut water with pulp',
                image: '/product/TenderCoconut.png',
                popular: true,
            },
            {
                name: 'Strawberry Splash',
                price: '₹30',
                description: 'Fresh strawberry with real fruit bits',
                image: '/product/Strawberry.png',
                popular: true,
            },
            {
                name: 'Chocolate Overload',
                price: '₹35',
                description: 'Decadent chocolate with chocolate chips',
                image: '/product/Rainbow.jpg',
            },
            {
                name: 'Butterscotch Dream',
                price: '₹35',
                description: 'Creamy butterscotch with a caramel twist',
                image: '/product/VeryBerryMix.jpg',
            },
            {
                name: 'Cookies & Cream',
                price: '₹35',
                description: 'Classic cookies and cream flavor',
                image: '/product/WatermelonPopsicles.jpg',
                popular: true,
            }

        ],
    },
    {
        id: 'gelatos',
        name: 'Gelatos',
        icon: LuIceCreamBowl,
        gradient: 'from-[#C8D8F1] to-[#A9C4A8]',
        description: 'Creamy, handcrafted gelatos with premium ingredients',
        items: [
            {
                name: 'Chocolate Indulgence',
                price: '₹50',
                description: 'Dark chocolate with cocoa chunks',
                image: '/product/ChocolateGelatos.png',
            },
            {
                name: 'Vanilla Thickshake',
                price: '₹60',
                description: 'Creamy vanilla shake',
                image: '/product/VanillaClassic.jpg',
            },
            {
                name: 'Strawberry Fields',
                price: '₹48',
                description: 'Fresh strawberry gelato',
                image: '/product/StrawberryGelato.jpg',
            },
            {
                name: 'Coffee Mocha',
                price: '₹52',
                description: 'Espresso-infused gelato',
                image: '/product/CoffeeGelato.png',
            },
            {
                name: 'Pistachio Dream',
                price: '₹58',
                description: 'Rich pistachio flavor',
                image: '/product/PistachioGelato.jpg',
            },
            {
                name: 'Salted Caramel',
                price: '₹55',
                description: 'Sweet and salty caramel',
                image: '/product/Biscoffcaramel.png',
                popular: true,
            },
            {
                name: 'Vanilla Cup',
                price: '₹60',
                description: 'Classic vanilla with a creamy twist',
                image: '/product/VanillaClassic.jpg',
            },
            {
                name: 'Chocolate Cup',
                price: '₹60',
                description: 'Rich chocolate with chocolate chips',
                image: '/product/Biscoffcaramel -1.png',
            },
            {
                name: 'Strawberry Cup',
                price: '₹60',
                description: 'Fresh strawberry with real fruit bits',
                image: '/product/Brownie.png',
                popular: true,
            }
        ],
    },
    {
        id: 'beverages',
        name: 'Shakes',
        icon: CiCoffeeCup,
        gradient: 'from-[#F5C07A] to-[#CFB5D9]',
        description: 'Cool and refreshing drinks to complement your dessert',
        items: [
            {
                name: 'Chocolate Thickshake',
                price: '₹65',
                description: 'Rich chocolate with ice cream',
                popular: true,
                image: '/product/ChocolateThickshakes.png',
            },
            {
                name: 'Strawberry Shake',
                price: '₹65',
                description: 'Fresh strawberry with cream',
                image: '/product/StrawberryThickshake.png',
            },
            {
                name: 'Cold Coffee',
                price: '₹70',
                description: 'Iced coffee with a hint of sweetness',
                image: '/product/CoffeeShake.png',
                popular: true,
            },
            {
                name: 'Mango Lassi Shake',
                price: '₹70',
                description: 'Traditional mango lassi style',
                image: '/product/AlphansoMangoThickshake.png',
                popular: true,
            },
            {
                name: 'Oreo Shake',
                price: '₹70',
                description: 'Cookies and cream blended shake',
                image: '/product/OreoShake.jpg',
                popular: true,
            },
            {
                name: 'Vanilla Shake',
                price: '₹65',
                description: 'Classic vanilla with ice cream',
                image: '/product/WalnutBrownieShake.jpg',
            },

        ],
    },
];



const FALLBACK_IMAGE = '/product/fallback.png'

export default function PopzillaMenu() {
    const [activeCategory, setActiveCategory] = useState('popsicles')
    const [searchTerm, setSearchTerm] = useState('')

    const currentCategory = menuCategories.find((cat) => cat.id === activeCategory)
    const filteredItems = currentCategory?.items.filter(
        (item) =>
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
    ) || []

    return (
        <div className="min-h-screen ">
            <div className="relative text-white min-h-screen flex items-center justify-center">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaLeaf className="w-4 h-4" />
                        <span className="text-sm font-medium">Fresh • Natural • Delicious</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-black mb-6">
                        Our Delicious Menu
                    </h1>
                    <p className="text-lg sm:text-xl text-[#2A2A2A]/80 opacity-90 max-w-2xl mx-auto">
                        Explore our range of real fruit popsicles, premium gelatos, and delightful desserts crafted with love and the finest ingredients.
                    </p>
                </div>
            </div>

            {/* <section className="relative flex justify-center gap-6 px-4 sm:px-6">
                <figure className="absolute inset-0 z-0">
                    <img
                        src="/background-2.png"
                        alt="Background image"
                        className="w-full h-full object-cover"
                    />
                </figure>
                <div className="relative z-10 flex  justify-center gap-6">
                    <figure>
                        <img
                            src="/product/menu-1.png"
                            alt="Menu item 1"
                            className="w-full max-w-[700px] rounded-2xl p-10 object-contain"
                        />
                    </figure>
                    <figure>
                        <img
                            src="/product/menu-2.png"
                            alt="Menu item 2"
                            className="w-full max-w-[700px] p-10 object-contain"
                        />
                    </figure>
                </div>
            </section> */}

            <section className="px-4 sm:px-6 py-12 sm:py-16 relative">
                <div className="relative z-10 max-w-7xl mx-auto ">
                    <div>
                        <div className="mb-12 max-w-md mx-auto">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search for your favorite flavor..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-6 py-4 bg-white/80 backdrop-blur-sm rounded-full border border-[#CFB5D9]/30 focus:border-[#CFB5D9] focus:outline-none focus:ring-4 focus:ring-[#CFB5D9]/20 text-[#2A2A2A] placeholder-[#2A2A2A]/50"
                                    aria-label="Search menu items"
                                />
                                <div className="absolute text-[#2A2A2A]/50 top-5 right-6">
                                    <FaSearch aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 mb-12 sm:mb-16">
                            {menuCategories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:bg-[#F5C07A] hover:text-white ${activeCategory === category.id
                                        ? `bg-[#b88dc9] text-white shadow-xl`
                                        : 'bg-white/80 backdrop-blur-sm text-[#2A2A2A] border border-[#CFB5D9]/20'
                                        }`}
                                    aria-label={`Select ${category.name} category`}
                                >
                                    <category.icon className="w-5 h-5" aria-hidden="true" />
                                    {category.name}
                                </button>
                            ))}
                        </div>
                        <div className="text-center mb-12">
                            {currentCategory && (
                                <div>
                                    <h2 className="text-3xl sm:text-4xl font-bold text-[#2A2A2A] mb-4">
                                        {currentCategory.name}
                                    </h2>
                                    <p className="text-base sm:text-lg text-[#2A2A2A]/70">
                                        {currentCategory.description}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
                            {filteredItems.map((item, index) => (
                                <div
                                    key={`${item.name}-${index}`}
                                    className="group bg-white/90 backdrop-blur-sm rounded-3xl border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden"
                                >
                                    {item.popular && (
                                        <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-[#F5C07A] to-[#CFB5D9] text-white text-xs font-bold rounded-full z-10 group-hover:scale-110 transition-transform duration-300">
                                            <FaStar className="w-3 h-3" aria-hidden="true" />
                                            Popular
                                        </div>
                                    )}
                                    <div className="relative">
                                        <div className="w-full aspect-[4/3]">
                                            {item.image ? (
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover rounded-t-3xl transition-all duration-300 group-hover:scale-105 group-hover:brightness-75"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gray-200 rounded-t-3xl transition-all duration-300 group-hover:scale-105 group-hover:brightness-75">
                                                    <FaIceCream className="text-[#CFB5D9] text-4xl" aria-hidden="true" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center transition-all duration-300 opacity-0 group-hover:opacity-100 bg-gradient-to-b from-transparent to-[#CFB5D9]/20">
                                            <h3 className="text-xl font-bold text-[#2A2A2A] mb-3">{item.name}</h3>
                                            <span className="text-2xl font-bold text-[#2A2A2A]">{item.price}</span>
                                            <p className="text-[#2A2A2A]/70 leading-relaxed mt-2">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-[#CFB5D9] rounded-3xl p-12 text-white text-center mb-16 shadow-2xl">
                        <div className="flex items-center justify-center gap-3 mb-6">
                            <FaMapMarkerAlt className="w-8 h-8" aria-hidden="true" />
                            <h3 className="text-3xl font-bold">Gujarat on a Stick</h3>
                        </div>
                        <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                            Experience the authentic taste of Gujarat with our specially crafted popsicles featuring local flavors and traditions!
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/30 hover:scale-105 transition-all duration-300">
                                <h4 className="font-bold mb-2">Kesar Mango</h4>
                                <p className="text-sm opacity-90">Premium Kesar mango from Gujarat</p>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/30 hover:scale-105 transition-all duration-300">
                                <h4 className="font-bold mb-2">Khajur Pak</h4>
                                <p className="text-sm opacity-90">Traditional date and nut flavor</p>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/30 hover:scale-105 transition-all duration-300">
                                <h4 className="font-bold mb-2">Shrikhand</h4>
                                <p className="text-sm opacity-90">Creamy yogurt-based delight</p>
                            </div>
                        </div>
                    </div>

                    {/* <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 hover:shadow-xl transition-all duration-300">
                            <h3 className="text-2xl font-bold text-[#2A2A2A] mb-6 flex items-center gap-3">
                                <FaIceCream className="w-6 h-6 text-[#CFB5D9]" aria-hidden="true" />
                                Popsicle Production
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#2A2A2A]/70">Per Hour</span>
                                    <span className="font-bold text-[#2A2A2A]">200 Popsicles</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#2A2A2A]/70">Per Day</span>
                                    <span className="font-bold text-[#2A2A2A]">1600-2000 Popsicles</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40 hover:shadow-xl transition-all duration-300">
                            <h3 className="text-2xl font-bold text-[#2A2A2A] mb-6 flex items-center gap-3">
                                <FaHeart className="w-6 h-6 text-[#C8D8F1]" aria-hidden="true" />
                                Gelato Production
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#2A2A2A]/70">Per Hour</span>
                                    <span className="font-bold text-[#2A2A2A]">10-12 Kg</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#2A2A2A]/70">Per Day</span>
                                    <span className="font-bold text-[#2A2A2A]">100-120 Kg</span>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>

                {/* <div className='relative z-10 max-w-7xl mx-auto '>
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 border border-[#CFB5D9]/20 shadow-xl">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-bold text-[#2A2A2A] mb-4">What Our Customers Say</h3>
                            <p className="text-[#2A2A2A]/70">From Taste of Vadodara - the biggest food festival</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center group">
                                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#CFB5D9] to-[#C8D8F1] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaStar className="w-8 h-8 text-white" aria-hidden="true" />
                                </div>
                                <blockquote className="text-lg font-medium text-[#2A2A2A] mb-4">
                                    "Fruitier and pulpier than most other brands"
                                </blockquote>
                                <div className="flex justify-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} className="w-4 h-4 text-[#F5C07A]" aria-hidden="true" />
                                    ))}
                                </div>
                            </div>

                            <div className="text-center group">
                                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#C8D8F1] to-[#A9C4A8] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaHeart className="w-8 h-8 text-white" aria-hidden="true" />
                                </div>
                                <blockquote className="text-lg font-medium text-[#2A2A2A] mb-4">
                                    "Juiciest popsicles at the most affordable prices"
                                </blockquote>
                                <div className="flex justify-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} className="w-4 h-4 text-[#F5C07A]" aria-hidden="true" />
                                    ))}
                                </div>
                            </div>

                            <div className="text-center group">
                                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-[#A9C4A8] to-[#F5C07A] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <FaLeaf className="w-8 h-8 text-white" aria-hidden="true" />
                                </div>
                                <blockquote className="text-lg font-medium text-[#2A2A2A] mb-4">
                                    "Freshest popsicle brand in the market!"
                                </blockquote>
                                <div className="flex justify-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} className="w-4 h-4 text-[#F5C07A]" aria-hidden="true" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
            </section>
        </div>
    )
}