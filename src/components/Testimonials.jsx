const testimonials = [
  {
    name: "Richard Nelson",
    role: "Founder & CEO",
    image: 12,
    text: "Super clean and easy to use. These Tailwind + React components saved me hours of dev time and countless lines of extra code.",
  },
  {
    name: "Sophia Martinez",
    role: "Founder & CEO",
    image: 32,
    text: "The design quality is top-notch. Perfect balance between simplicity and style. Highly recommend for any creative developer!",
  },
  {
    name: "Ethan Roberts",
    role: "Founder & CEO",
    image: 47,
    text: "Absolutely love the reusability of these components. My workflow feels 10x faster now with cleaner and more consistent code.",
  },
  {
    name: "Isabella Kim",
    role: "Founder & CEO",
    image: 5,
    text: "Clean, elegant, and efficient. These components are a dream for any modern web developer who values beautiful code.",
  },
  {
    name: "Liam Johnson",
    role: "Founder & CEO",
    image: 14,
    text: "I've tried dozens of UI kits, but this one just feels right. Everything works seamlessly and looks incredibly polished.",
  },
  {
    name: "Ava Patel",
    role: "Founder & CEO",
    image: 20,
    text: "Brilliantly structured components with clean, modern styling. Makes development a joy and design updates super quick.",
  },
];

function Testimonials() {
  return (
    <section
      id="pricing"
      className="
        mx-auto
        w-[calc(100%-32px)]
        max-w-[1090px]
        pt-24
        md:pt-28
      "
    >
      {/* Heading */}
      <div className="mx-auto mb-10 max-w-[490px] text-center">
        <h2 className="sub-heading text-[34px] font-semibold tracking-tight text-[#2d3f5a]">
          Our Testimonials
        </h2>

        <p className="paragraph mt-2 text-[8px] leading-relaxed text-[#95a0aa] sm:text-[14px]">
          Hear from our satisfied customers about the benefits of using SlideX.
          We love hearing from our customers.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div
        className="
          grid
          gap-6
          md:grid-cols-3
        "
      >
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="
              rounded-md
              border
              border-[#e6e6eb]
              bg-white
              p-4
              transition
              duration-300
              hover:-translate-y-1
              hover:shadow-lg
            "
          >
            {/* Stars */}
            <div className="text-[24px] tracking-widest text-[#5e6677]">
              ★★★★★
            </div>

            {/* Review */}
            <p
              className="
                mt-2
                mb-5
                min-h-[42px]
                text-[14px]
                leading-relaxed
                text-[#73767f]
                paragraph
              "
            >
              “{item.text}”
            </p>

            {/* User */}
            <div className="mt-3 flex items-center gap-2">
              <img
                src={`https://i.pravatar.cc/80?img=${item.image}`}
                alt={item.name}
                className="size-10 rounded-full object-cover"
              />

              <div>
                <h3 className="text-[14px] font-semibold text-[#4a5565]">
                  {item.name}
                </h3>

                <p className="mt-0.5 text-[13px] text-[#8c929f]">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
