const creations = [
  {
    title: "Autumn Leaf Harmony",
    description:
      "Earthy seasonal tones with organic patterns, bringing coziness and natural charm into interiors.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Winter Frost Calm",
    description:
      "Crisp whites with frosted details, enhancing minimalist and contemporary spaces with sophistication.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Spring Canvas",
    description:
      "Pastel floral tones that uplift interiors with beauty, freshness, and vibrant seasonal energy.",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=85",
  },
];

function Creations() {
  return (
    <section
      id="creations"
      className="mx-auto w-[calc(100%-32px)] max-w-[1090px] pt-24 md:pt-28"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-10 max-w-[490px] text-center">
        <h2 className="sub-heading text-[34px] font-semibold tracking-tight text-[#2d3f5a]">
          Our Latest Creations
        </h2>

        <p className="paragraph mt-2 text-[8px] leading-relaxed text-[#8a8d95] sm:text-[15px]">
          A visual collection of our most recent works - each piece crafted with
          intention, emotion, and style.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-7 md:grid-cols-3">
        {creations.map((item) => (
          <article key={item.title} className="group">
            {/* Image */}
            <div className="overflow-hidden rounded-lg">
              <img
                src={item.image}
                alt={item.title}
                className="
                  aspect-[1.37]
                  w-full
                  object-cover
                  transition
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>

            {/* Title */}
            <h3 className="mt-3 mb-1 text-[16px] font-semibold text-[#304157]">
              {item.title}
            </h3>

            {/* Description */}
            <p className="mt-1 text-[15px] leading-relaxed text-[#838a93] paragraph">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Creations;
