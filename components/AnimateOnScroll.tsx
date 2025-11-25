import React from 'react'
import Image from 'next/image'
import illustration from "@/assets/illustration-1.svg"

function AnimateOnScroll() {
    return ( 
    <div
        className="bg-accent-secondary/[15%] bg-pink-100 rounded-[40px] px-8 md:px-12 py-10 flex flex-col xl:flex-row items-center gap-10 xl:gap-x-[60px] text-center xl:text-left"  data-aos="fade-up" data-aos-delay="350"
    >
    <div
        className="w-full xl:w-1/2 flex justify-center"
        data-aos="zoom-in-left"
    > 
    <Image
        src={illustration}
        alt="AOS Illustration"
        className="w-full h-auto max-w-md"
        priority/> 
    </div>
        <div
            className="w-full xl:w-1/2 space-y-5"
        >
            <h2 className="text-3xl md:text-5xl font-bold text-[#212353]" data-aos="fade-up" data-aos-delay="300">
                AOS - an animate on scroll library
            </h2>
            <p className="text-slate-500 leading-relaxed text-base md:text-lg"  data-aos="fade-up" data-aos-delay="400">
                In this template I am using AOS animation. It has different cool
                options to animate an element, some of which are being demonstrated
                in this template. Below showcase a few examples.
            </p>
        </div>
    </div>
    )
}

export default AnimateOnScroll
