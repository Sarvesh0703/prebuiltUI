function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for subscribing!");
  };

  return (
    <section
      id="newsletter"
      className="
        mx-auto
        w-[calc(100%-32px)]
        max-w-[650px]
        pb-24
        pt-24
        md:pb-28
        md:pt-28
      "
    >
      {/* Heading */}
      <div className="mx-auto mb-10 max-w-[490px] text-center">
        <h2
          className="sub-heading
            text-[34px]
            font-semibold
            tracking-tight
            text-[#2d3f5a]
          "
        >
          Join Newsletter
        </h2>

        <p
          className="paragraph
            mt-2
            text-[8px]
            leading-relaxed
            text-[#8a8d95]
            sm:text-[15px]
          "
        >
          A visual collection of our most recent works - each piece crafted with
          intention, emotion, and style.
        </p>
      </div>

      {/* Newsletter Form */}
      <form
        onSubmit={handleSubmit}
        className="
          mx-auto
          flex
          h-14
          w-full
          max-w-[650px]
          items-center
          rounded-full
          border
          border-[#edf0f5]
          bg-[#f4f6fa]
          p-1
        "
      >
        {/* Input */}
        <input
          type="email"
          required
          placeholder="Enter your email address"
          className="
            min-w-0
            flex-1
            bg-transparent
            px-4
            text-[8px]
            text-gray-700
            outline-none
            placeholder:text-[#a2a6af]
            sm:text-[8px]
          "
        />

        {/* Button */}
        <button
          type="submit"
          className="
            h-11
            shrink-0
            rounded-full
            bg-gradient-to-r
            from-[#6549ff]
            to-[#8a72ff]
            px-5
            text-[8px]
            font-semibold
            text-white
            transition
            sm:px-6
            sm:text-[9px]
          "
        >
          Get Updates
        </button>
      </form>
    </section>
  );
}

export default Newsletter;
