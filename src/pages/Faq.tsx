'use client'

import React, { useState } from 'react'
import { FaChevronDown, FaChevronUp, FaIceCream, FaStore, FaHeart, FaQuestionCircle } from "react-icons/fa"

const faqData = [
    {
        id: 1,
        category: 'Products',
        icon: FaIceCream,
        questions: [
            {
                question: 'What makes Popzilla popsicles different from other brands?',
                answer: 'Our popsicles are made with real fruit pulp and no added chemicals or artificial preservatives. We use only natural ingredients to ensure the freshest and most authentic taste, making them healthier and more flavorful than most other brands in the market.'
            },
            {
                question: 'How many flavors do you offer?',
                answer: 'We offer 15+ flavors of fruit-based popsicles and 10+ flavors of premium gelatos. Our range includes classic favorites like Mango, Orange, and Watermelon, as well as unique Gujarat-inspired flavors like Kesar Mango, Khajur Pak, and Shrikhand.'
            },
            {
                question: 'Are your products suitable for children?',
                answer: 'Absolutely! Our popsicles are made with natural fruit pulp and no harmful chemicals, making them a healthy and safe treat for children. We started Popzilla with the mission to make eating fruits more exciting for kids!'
            },
            {
                question: 'Do you offer sugar-free or diabetic-friendly options?',
                answer: 'Yes, we have sugar-free variants available for our health-conscious customers. Please check with your nearest outlet for availability of sugar-free flavors.'
            }
        ]
    },
    {
        id: 2,
        category: 'Franchise',
        icon: FaStore,
        questions: [
            {
                question: 'What is the investment required for a Popzilla franchise?',
                answer: 'The total investment varies by location and setup type. For a complete outlet setup, the investment typically ranges from ₹8-12 lakhs including franchise fees, equipment, interior setup, and initial inventory. We provide detailed investment breakdowns during our consultation process.'
            },
            {
                question: 'What kind of support do you provide to franchisees?',
                answer: 'We provide comprehensive support including setup assistance, equipment installation, staff training, marketing support, standardized recipes, ongoing operational guidance, and regular quality checks. Our experienced team ensures smooth operations from day one.'
            },
            {
                question: 'What are the space requirements for opening an outlet?',
                answer: 'For an outlet, you need a minimum of 300-500 sq. ft. of space. For a production unit, the requirement is 800-1000 sq. ft. The location should preferably be in a high-footfall area like shopping complexes, food courts, or busy market areas.'
            },
            {
                question: 'How much can I earn from a Popzilla franchise?',
                answer: 'Earnings depend on location, footfall, and operational efficiency. On average, our successful franchisees see a return on investment within 18-24 months. We provide detailed profitability projections during our business discussion.'
            },
            {
                question: 'Do you provide training for franchise operations?',
                answer: 'Yes, we provide complete training covering product preparation, quality standards, customer service, inventory management, and business operations. Training is conducted at our headquarters and also at your outlet location.'
            }
        ]
    },
    {
        id: 3,
        category: 'Operations',
        icon: FaHeart,
        questions: [
            {
                question: 'What is your daily production capacity?',
                answer: 'Our popsicle machines can produce 200 popsicles per hour, totaling 1600-2000 popsicles per day. For gelatos, we can produce 10-12 kg per hour, totaling 100-120 kg per day per machine.'
            },
            {
                question: 'How do you maintain quality consistency across outlets?',
                answer: 'We have defined and streamlined SOPs (Standard Operating Procedures) for all operations. Regular quality audits, standardized recipes, centralized procurement of key ingredients, and ongoing training ensure uniform quality across all outlets.'
            },
            {
                question: 'What is the shelf life of your products?',
                answer: 'Our popsicles have a shelf life of 6-8 months when stored properly in freezer conditions. Gelatos should be consumed within 3-4 months for optimal taste and quality. We follow strict FIFO (First In, First Out) inventory management.'
            },
            {
                question: 'Do you provide ingredients and raw materials?',
                answer: 'Yes, we have a well-structured vendor development and procurement system that provides cost advantages. Key ingredients and specialized items are supplied through our network, while common ingredients can be sourced locally as per our approved vendor list.'
            }
        ]
    },
    {
        id: 4,
        category: 'General',
        icon: FaQuestionCircle,
        questions: [
            {
                question: 'Where are Popzilla outlets currently located?',
                answer: 'We currently operate in Gujarat with our main presence in Vadodara. We are rapidly expanding and looking for franchise partners in other cities across Gujarat and neighboring states.'
            },
            {
                question: 'Can I customize flavors for my local market?',
                answer: 'Yes, we encourage local flavor customization based on regional preferences. Our R&D team can work with you to develop flavors that cater to your local market while maintaining our quality standards.'
            },
            {
                question: 'Do you cater to events and parties?',
                answer: 'Yes, we provide bulk orders for events, parties, and celebrations. We have successfully catered to large events like the Taste of Vadodara festival. Contact your nearest outlet for bulk order requirements and pricing.'
            },
            {
                question: 'How can I place a bulk order?',
                answer: 'For bulk orders, please contact your nearest Popzilla outlet directly or reach out to our customer service. We require advance notice for large orders to ensure availability and timely delivery.'
            },
            {
                question: 'Are your products available for home delivery?',
                answer: 'Delivery availability depends on the specific outlet and location. Many of our franchise partners offer delivery services through popular food delivery apps. Check with your nearest outlet for delivery options.'
            }
        ]
    }
]

export default function PopzillaFAQ() {
    const [activeCategory, setActiveCategory] = useState('Products')
    const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({})

    // interface Question {
    //     question: string
    //     answer: string
    // }

    // interface Category {
    //     id: number
    //     category: string
    //     icon: React.ComponentType
    //     questions: Question[]
    // }

    interface OpenQuestions {
        [key: string]: boolean
    }

    const toggleQuestion = (questionIndex: string): void => {
        setOpenQuestions((prev: OpenQuestions) => ({
            ...prev,
            [questionIndex]: !prev[questionIndex]
        }))
    }

    const currentCategory = faqData.find(cat => cat.category === activeCategory)

    return (
        <div
            className="min-h-screen relative">
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                <div className="text-center mb-12">
                    <div className="inline-flex text-white items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
                        <FaQuestionCircle className="w-4 h-4 text-white" />
                        <span className="text-sm font-medium text-white">Help Center</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-6">
                        Frequently Asked Questions
                    </h1>
                    <p className="text-lg text-[#2A2A2A]/70 max-w-2xl mx-auto">
                        Find answers to common questions about our products, franchise opportunities, and operations.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {faqData.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setActiveCategory(category.category)}
                            className={`flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 ${activeCategory === category.category
                                ? 'bg-[#b88dc9] text-white shadow-xl'
                                : 'bg-white/80 backdrop-blur-sm text-[#2A2A2A] border border-[#CFB5D9]/20 hover:border-[#CFB5D9]/40'
                                }`}
                        >
                            <category.icon className="w-5 h-5" />
                            {category.category}
                        </button>
                    ))}
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-[#CFB5D9]/20 overflow-hidden shadow-xl">
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-8">
                            {currentCategory && <currentCategory.icon className="w-8 h-8 text-[#CFB5D9]" />}
                            <h2 className="text-3xl font-bold text-[#2A2A2A]">
                                {activeCategory} FAQs
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {currentCategory?.questions.map((faq, index) => {
                                const questionKey = `${activeCategory}-${index}`
                                const isOpen = openQuestions[questionKey]

                                return (
                                    <div
                                        key={index}
                                        className="bg-white/60 backdrop-blur-sm rounded-2xl border border-[#CFB5D9]/20 overflow-hidden transition-all duration-300 hover:border-[#CFB5D9]/40 hover:shadow-lg"
                                    >
                                        <button
                                            onClick={() => toggleQuestion(questionKey)}
                                            className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-[#CFB5D9]/5 transition-colors duration-200"
                                        >
                                            <h3 className="text-lg font-semibold text-[#2A2A2A] pr-4">
                                                {faq.question}
                                            </h3>
                                            <div className="flex-shrink-0">
                                                {isOpen ? (
                                                    <FaChevronUp className="w-5 h-5 text-[#CFB5D9]" />
                                                ) : (
                                                    <FaChevronDown className="w-5 h-5 text-[#CFB5D9]" />
                                                )}
                                            </div>
                                        </button>

                                        <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                                            <div className="px-6 pb-5">
                                                <div className="pt-2 border-t border-[#CFB5D9]/10">
                                                    <p className="text-[#2A2A2A]/80 leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}