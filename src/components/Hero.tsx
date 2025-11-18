"use client";

import React, { useState } from 'react';
import Image from 'next/image';

import AppStoreButton from './AppStoreButton';
import PlayStoreButton from './PlayStoreButton';

import { heroDetails } from '@/data/hero';

const Hero: React.FC = () => {
    const [email, setEmail] = useState('');
    const [sent, setSent] = useState(false);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        // placeholder action — in a real app we'd POST to an endpoint
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <section
            id="hero"
            className="relative flex items-center justify-center pb-0 pt-20 md:pt-24 px-5"
        >
            <div className="absolute left-0 top-0 bottom-0 -z-10 w-full">
                <div className="absolute inset-0 h-full w-full bg-hero-background [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]" />
            </div>

            {/* large spacer ensures the fixed header doesn't overlap hero text */}
            <div className="h-36 md:h-56" aria-hidden="true" />

            <div className="text-center">
                <h1 className="text-3xl md:text-4xl md:leading-tight font-extrabold text-foreground max-w-lg md:max-w-2xl mx-auto">{heroDetails.heading}</h1>
                <p className="mt-3 text-foreground max-w-xl mx-auto text-base">{heroDetails.subheading}</p>

                <div className="mt-6 flex flex-col sm:flex-row items-center sm:gap-4 w-fit mx-auto">
                    <AppStoreButton />
                    <PlayStoreButton />
                </div>

                <form onSubmit={submit} className="mt-8 flex items-center justify-center gap-2 mx-auto w-full max-w-md">
                    <input
                        type="email"
                        aria-label="Email address to receive app link"
                        placeholder="Get the app link — enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-l-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#111] text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={!email}
                        className={
                            `px-5 py-3 rounded-r-full bg-primary text-background font-semibold shadow-lg transition transform duration-200 focus:outline-none focus:ring-4 focus:ring-primary/25 ` +
                            `${!email ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl active:translate-y-0.5'}`
                        }
                        aria-disabled={!email}
                    >
                        {sent ? 'Link sent' : 'Send Link'}
                    </button>
                </form>

                {heroDetails.centerImageSrc && (
                    <Image
                        src={heroDetails.centerImageSrc}
                        width={420}
                        height={360}
                        quality={100}
                        sizes="(max-width: 768px) 100vw, 420px"
                        priority={true}
                        unoptimized={true}
                        alt="app mockup"
                        className='relative mt-12 md:mt-16 mx-auto z-10'
                    />
                )}
            </div>
        </section>
    );
};

export default Hero;
