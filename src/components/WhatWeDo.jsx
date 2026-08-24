import React from "react";
import aboutImg from "../assets/images/about-img.webp";

function WhatWeDo() {
  return (
    <section
      id="stories"
      className="
        mx-auto
        grid
        w-[calc(100%-32px)]
        max-w-[1090px]
        items-center
        gap-10
        pt-20
        md:grid-cols-2
        md:gap-16
        md:pt-28
      "
    >
      {/* LEFT IMAGE */}
      <div className="relative mx-auto w-full max-w-[500px] md:ml-8">
        <img
          src={aboutImg}
          alt="Team collaboration"
          className="
            aspect-[1.32]
            w-full
            rounded-xl
            object-cover
            shadow-2xl
            shadow-purple-500/15
          "
        />

        {/* FLOATING CARD */}
        <div
          className="
            absolute
            -bottom-4
            left-2
            flex
            items-center
            gap-2
            rounded-lg
            bg-white
            px-3
            py-2
            text-[8px]
            font-semibold
            shadow-xl
            sm:left-5
          "
        >
          {/* Avatars */}
          <div className="flex">
            <img
              src="https://i.pravatar.cc/80?img=12"
              alt=""
              className="size-6 rounded-full border-2 border-white"
            />

            <img
              src="https://i.pravatar.cc/80?img=32"
              alt=""
              className="-ml-2 size-6 rounded-full border-2 border-white"
            />

            <img
              src="https://i.pravatar.cc/80?img=47"
              alt=""
              className="-ml-2 size-6 rounded-full border-2 border-white"
            />
          </div>

          {/* Number */}
          <span className="text-[#6650f7]">50+</span>

          {/* Text */}
          <span className="leading-tight">
            Join our developer
            <br />
            community
          </span>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div>
        {/* Small Heading */}
        <div
          className="
            mb-8
            inline-block
            border-b-2
            border-[#7359ff]
            pb-1
            text-[18px]
            font-bold
            text-[#2d3f5a]
          "
        >
          WHAT WE DO?
        </div>

        {/* Paragraph 1 */}
        <p
          className="paragraph
            max-w-[500px]
            text-[9px]
            text-gray-500
            sm:text-[15px]
          "
        >
          PrebuiltUI helps you build faster by transforming your design vision
          into fully functional, production-ready UI components.
        </p>

        {/* Paragraph 2 */}
        <p
          className="
            mt-3
            paragraph
            max-w-[490px]
            text-[9px]
            text-gray-500
            sm:text-[15px]
          "
        >
          Whether you're launching a SaaS app, landing page, or dashboard, our
          collection of Tailwind CSS components is crafted to boost your
          development speed and improve user experience.
        </p>

        {/* Paragraph 3 */}
        <p
          className="
            mt-3
            paragraph
            max-w-[500px]
            text-[9px]
            text-gray-500
            sm:text-[15px]
          "
        >
          From UI design systems to automation-ready layouts, PrebuiltUI
          empowers you to build beautifully and scale effortlessly.
        </p>

        {/* Button */}
        <button
          onClick={() =>
            document
              .getElementById("creations")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="
            mt-8
            flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-[#6549ff]
            to-[#8a72ff]
            px-5
            py-2.5
            text-[9px]
            font-semibold
            text-white
            shadow-lg
            shadow-purple-500/20
            transition
            hover:scale-105
          "
        >
          Read more
          <span>→</span>
        </button>
      </div>
    </section>
  );
}

export default WhatWeDo;
