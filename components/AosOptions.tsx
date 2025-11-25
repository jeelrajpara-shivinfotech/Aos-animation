"use client";
import Image from "next/image";
import feature from "@/assets/feature1.png"
import feature1bg from "@/assets/feature1_bg-1.png"
import feature2 from "@/assets/feature_2.png"
import feature2bg from "@/assets/feature2bg.png"
import feature3 from "@/assets/feature_3.png"
import feature3bg from "@/assets/feature3_bg.png"

export default function AosOptions() {
  return (
    <div>
      <div className="text-center">
        <h2 className="text-2xl md:text-5xl font-bold text-[#212353] mb-6 xl-mb-12">
          AOS Options
        </h2>
        <p className="text-slate-500 leading-relaxed text-base md:text-lg max-w-[584px] mx-auto mb-16 xl:mb-24">
          AOS options provided from the library. These 4 sections below are being
          animated using the fade, flip, slide and slide animations.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-[50px] lg:grid-cols-2">
        <div
          className="feature-list-wrapper w-full max-w-[540px] mx-auto h-[358px] relative flex flex-col items-center justify-center xl:flex-row xl:justify-start"
          data-aos="fade-up"
          data-aos-offset="100"
          data-aos-delay="400"  
        >
          <div className="bg-image hidden lg:flex absolute top-0 right-0 -z-10">
            <Image
              src={feature1bg}
              alt="Feature Background"
            />
          </div>
          <div
            className="illustration max-w-[120px] xl:mr-7 xl:max-w-[232px]"
            data-aos="zoom-in-right"
            data-aos-delay="400"
          >
            <Image
              src={feature}
              alt="Feature"
              width={200}
              height={200}
            />
          </div>
          <div className="description max-w-[220px] text-center xl:text-left">
            <h3 className="mb-4 font-semibold text-lg">Fade animations</h3>
            <p className="font-light italic mb-4 text-sm">
              Using 'fade-up' for this grid. Other Fade animations include:
              fade-up, fade-down, fade-left, fade-right, fade-up-right,
              fade-up-left, fade-down-right, fade-down-left.
            </p>

            <div className="flex items-center justify-center xl:justify-start gap-x-2 group">
              <a
                href="https://github.com/michalsnik/aos"
                target="_blank"
                className="text-primary font-bold hover:text-purple-600"
              >
                Learn more
              </a>

              <svg
                stroke="currentColor"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="text-xl text-purple-600 group-hover:ml-[5px] transition-all"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
        <div
          className="feature-list-wrapper w-full max-w-[540px] mx-auto h-[358px] relative flex flex-col items-center justify-center xl:flex-row xl:justify-start" data-aos="flip-up" data-aos-offset="100" data-aos-delay="700"
        >
          <div className="bg-image hidden lg:flex absolute top-0 right-0 -z-10">
            <Image
              src={feature2bg}
              alt="Feature Background"
            />
          </div>
          <div
            className="illustration max-w-[120px] xl:mr-7 xl:max-w-[232px]" data-aos="zoom-in-right" data-aos-delay="700"
          >
            <Image
              src={feature2}
              alt="Feature"
              width={200}
              height={200}
            />
          </div>
          <div className="description max-w-[220px] text-center xl:text-left">
            <h3 className="mb-4 font-semibold text-lg">Fade animations</h3>
            <p className="font-light italic mb-4 text-sm">
              Using 'fade-up' for this grid. Other Fade animations include:
              fade-up, fade-down, fade-left, fade-right, fade-up-right,
              fade-up-left, fade-down-right, fade-down-left.
            </p>

            <div className="flex items-center justify-center xl:justify-start gap-x-2 group">
              <a
                href="https://github.com/michalsnik/aos"
                target="_blank"
                className="text-primary font-bold hover:text-purple-600"
              >
                Learn more
              </a>

              <svg
                stroke="currentColor"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="text-xl text-purple-600 group-hover:ml-[5px] transition-all"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
        <div
          className="feature-list-wrapper w-full max-w-[540px] mx-auto h-[358px] relative flex flex-col items-center justify-center xl:flex-row xl:justify-start" data-aos="slide-left" data-aos-offset="100" data-aos-delay="1000"
        >
          <div className="bg-image hidden lg:flex absolute top-0 right-0 -z-10">
            <Image
              src={feature3bg}
              alt="Feature Background"
            />
          </div>
          <div
            className="illustration max-w-[120px] xl:mr-7 xl:max-w-[232px]" data-aos="zoom-in-right" data-aos-delay="1000"
          >
            <Image
              src={feature3}
              alt="Feature"
              width={200}
              height={200}
            />
          </div>
          <div className="description max-w-[220px] text-center xl:text-left">
            <h3 className="mb-4 font-semibold text-lg">Fade animations</h3>
            <p className="font-light italic mb-4 text-sm">
              Using 'fade-up' for this grid. Other Fade animations include:
              fade-up, fade-down, fade-left, fade-right, fade-up-right,
              fade-up-left, fade-down-right, fade-down-left.
            </p>

            <div className="flex items-center justify-center xl:justify-start gap-x-2 group">
              <a
                href="https://github.com/michalsnik/aos"
                target="_blank"
                className="text-primary font-bold hover:text-purple-600"
              >
                Learn more
              </a>

              <svg
                stroke="currentColor"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="text-xl text-purple-600 group-hover:ml-[5px] transition-all"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
        <div
          className="feature-list-wrapper w-full max-w-[540px] mx-auto h-[358px] relative flex flex-col items-center justify-center xl:flex-row xl:justify-start"
          data-aos="zoom-in-right"
          data-aos-offset="100"     
          data-aos-delay="1300"
        >
          <div className="bg-image hidden lg:flex absolute top-0 right-0 -z-10">
            <Image
              src={feature1bg}
              alt="Feature Background"
            />
          </div>
          <div
            className="illustration max-w-[120px] xl:mr-7 xl:max-w-[232px]"
            data-aos="zoom-in-right"
            data-aos-delay="130"
          >
            <Image
              src={feature}
              alt="Feature"
              width={200}
              height={200}
            />
          </div>
          <div className="description max-w-[220px] text-center xl:text-left">
            <h3 className="mb-4 font-semibold text-lg">Fade animations</h3>
            <p className="font-light italic mb-4 text-sm">
              Using 'fade-up' for this grid. Other Fade animations include:
              fade-up, fade-down, fade-left, fade-right, fade-up-right,
              fade-up-left, fade-down-right, fade-down-left.
            </p>

            <div className="flex items-center justify-center xl:justify-start gap-x-2 group">
              <a
                href="https://github.com/michalsnik/aos"
                target="_blank"
                className="text-primary font-bold hover:text-purple-600"
              >
                Learn more
              </a>

              <svg
                stroke="currentColor"
                fill="currentColor"
                viewBox="0 0 16 16"
                className="text-xl text-purple-600 group-hover:ml-[5px] transition-all"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
