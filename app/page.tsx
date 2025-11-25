import Image from "next/image";
import logo from "@/assets/flowerLogo.png";
import illustration from "@/assets/illustration-hero.svg";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import AosOptions from "@/components/AosOptions";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-16 py-10 overflow-hidden space-y-20">
      <div className="flex items-center md:gap-x-[110px] gap-x-5" data-aos="zoom-stationary" data-aos-delay="1200" data-aos-duration="1000" data-aos-once="true">
        <Image
          src={logo}
          alt="Logo"
          className="w-10 md:w-12"
          priority
        />
      </div>
      <div className="flex flex-col md:flex-row justify-between mt-16 items-center gap-10 text-center lg:text-left md:text-left">
        <div className="space-y-5 max-w-xl" >
          <h2
            className="text-4xl md:text-6xl font-bold text-[#212353]"
            data-aos="fade-down" data-aos-delay="400" data-aos-once="true"
          >
            An open source AOS template
          </h2>

          <p className="text-slate-700 text-lg md:text-xl max-w-md" data-aos="fade-down" data-aos-delay="500">
            Built with NextJS, TailwindCSS and AOS animation. I designed the
            first illustration myself using character builder by sapiens.ui8.net
          </p>

          <button className="rounded-3xl px-6 py-4 bg-purple-500 text-white hover:bg-purple-600 cursor-pointer" data-aos="fade-down" data-aos-delay="600">
            Learn More
          </button>
        </div>
        <div
          className="w-full md:w-[500px] lg:w-[600px]"
         data-aos="fade-up"
         data-aos-delay="700"
         data-aos-offset="300"    
         data-aos-easing="ease-out-cubic"
        >
          <Image
            src={illustration}
            alt="Hero Illustration"
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
      <div>
        <AnimateOnScroll />
      </div>
      <div>
        <AosOptions />
      </div>
        <section
          className="flex justify-center items-center hover:text-purple-600"
          data-aos="zoom-in"
          data-aos-offset="10"
        >
          <Link
            href="https://github.com/jeelrajpara-shivinfotech/Aos-animation"
            className="flex justify-center items-center gap-1 group"
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className="text-sm font-semibold text-slate-500 group-hover:text-purple-600">
              View project on
            </p>
            <p><FaGithub /></p>
            <p className="font-bold">GitHub</p>
          </Link>
        </section>
    </div>
  );
}
