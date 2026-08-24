function Hero() {
  return (
    <section
      id="home"
      className="
        relative overflow-hidden pb-5
        bg-[radial-gradient(circle_at_25%_55%,rgba(246,255,224,.8),transparent_30%),radial-gradient(circle_at_75%_55%,rgba(248,227,255,.8),transparent_35%)]
      "
    >
      <div
        className="
          mx-auto
          flex
          min-h-[500px]
          w-[calc(100%-24px)]
          max-w-[1090px]
          flex-col
          items-center
          px-3
          pt-10
          pb-5
          text-center
          md:min-h-[455px]
          md:pt-11
        "
      >

        {/* Community */}
        <div
          className="
          join-commit
            mb-4 flex items-center gap-2
            rounded-full border border-[#e3e9fe]
            bg-white/80
            px-2 pr-4 py-2
            text-[15px] text-gray-500
          "
        >
          <div className="flex">
            <img
              src="https://i.pravatar.cc/80?img=12"
              className="size-7 rounded-full border-2 border-white"
              alt=""
            />

            <img
              src="https://i.pravatar.cc/80?img=32"
              className="-ml-3 size-7 rounded-full border-2 border-white"
              alt=""
            />

            <img
              src="https://i.pravatar.cc/80?img=47"
              className="-ml-3 size-7 rounded-full border-2 border-white"
              alt=""
            />
          </div>

          <span>
            Join community of 1m+ founders
          </span>
        </div>


        {/* Heading */}
        <h1
          className="heading
            max-w-[780px]
            text-[38px]
            font-bold
            leading-[1.08]
            tracking-[-2px]
            sm:text-5xl
            md:text-[64px]
          "
        >
          Build, Launch & Scale
          <br />

          <span
            className="
              bg-gradient-to-r
              from-[#7a60ff]
              to-[#6576ff]
              bg-clip-text
              text-transparent
            "
          >
            with PrebuiltUI.
          </span>
        </h1>


        {/* Description */}
        <p
          className="paragraph
            mt-4
            mb-4
            max-w-[440px]
            text-[11px]
            leading-relaxed
            text-gray-500
            sm:text-[15px]
          "
        >
          A high-performance, serverless Postgres database
          that helps you ship fast and scale without limits.
        </p>


        {/* CTA */}
        <button
          className="
            mt-4
            mb-3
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
          get started for free

          <span>→</span>
        </button>


        {/* Install command */}
        <div
          className="
            mt-4
            mb-5
            flex
            h-10
            w-[300px]
            items-center
            justify-between
            rounded
            border
            border-gray-200
            bg-white/80
            px-2
            font-mono
            text-[15px]
            text-gray-400
            install
          "
        >
          <span>
            $ npm install prebuiltui@latest
          </span>

          <span>
            ⧉
          </span>
        </div>


        {/* Trusted */}
        <div
          className="
            mt-10
            w-full
            text-[15px]
            text-[#4e576d]
          "
        >
          <p className="mb-8">
            Trusting by leading brands, including —
          </p>


          <div
            className="
              mx-auto
              mt-5
              flex
              max-w-[760px]
              flex-wrap
              items-center
              justify-around
              gap-x-7
              gap-y-4
              text-gray-400
            "
          >
            <span className="font-serif text-[24px]">
              Instagram
            </span>

            <span className="text-[24px] font-bold">
              Framer
            </span>

            <span className="text-[24px] font-bold">
              Microsoft
            </span>

            <span className="text-[24px] font-bold">
              HUAWEI
            </span>

            <span className="text-[24px] font-bold">
              Walmart
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;