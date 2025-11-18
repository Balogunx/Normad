import { FiBarChart2, FiBriefcase, FiDollarSign, FiLock, FiPieChart, FiShield, FiTarget, FiTrendingUp, FiUser } from "react-icons/fi";

import { IBenefit } from "@/types"

export const benefits: IBenefit[] = [
    {
        title: "Product Strategy",
        description: "We help define product vision and prioritize features so your mobile product solves real user needs.",
        bullets: [
            {
                title: "Discovery Workshops",
                description: "Rapid alignment sessions to map user journeys and success metrics.",
                icon: <FiBarChart2 size={26} />
            },
            {
                title: "Roadmap & KPIs",
                description: "Clear milestones and measurable goals to reduce time-to-market.",
                icon: <FiTarget size={26} />
            },
            {
                title: "User Research",
                description: "Validate ideas with interviews and prototype testing.",
                icon: <FiTrendingUp size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.webp"
    },
    {
        title: "Design & UX",
        description: "Polished interfaces that feel native and reduce friction for your users.",
        bullets: [
            {
                title: "Mobile-first UI",
                description: "Designs optimized for thumb reach, clarity, and accessibility.",
                icon: <FiPieChart size={26} />
            },
            {
                title: "Prototyping",
                description: "Clickable prototypes for rapid validation and stakeholder buy-in.",
                icon: <FiBriefcase size={26} />
            },
            {
                title: "Design Systems",
                description: "Reusable components to speed up development and maintain consistency.",
                icon: <FiUser size={26} />
            }
        ],
        imageSrc: "/images/hero-mockup.webp"
    },
    {
        title: "Engineering & Launch",
        description: "Robust, testable code and smooth app store submissions to get your product into users' hands.",
        bullets: [
            {
                title: "Native & Cross-platform",
                description: "We pick the right technology stack for your product needs.",
                icon: <FiShield size={26} />
            },
            {
                title: "Performance & QA",
                description: "Thorough testing and optimization to ensure reliability at scale.",
                icon: <FiLock size={26} />
            },
            {
                title: "App Store Support",
                description: "Guidance for submission, metadata, and review responses.",
                icon: <FiDollarSign size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.webp"
    },
]