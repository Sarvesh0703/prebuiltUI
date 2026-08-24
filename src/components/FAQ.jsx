import { useState } from "react";

const questions = [
  {
    question: "Do I need coding or design experience to use PrebuiltUI?",
    answer:
      "No. PrebuiltUI is designed to be easy to use for both beginners and experienced developers. You can copy, customize, and use the components in your project.",
  },
  {
    question:
      "What is PrebuiltUI and how does it help developers and designers?",
    answer:
      "PrebuiltUI provides ready-to-use UI components that help developers and designers build modern websites faster.",
  },
  {
    question: "Can I use PrebuiltUI components in my existing project?",
    answer:
      "Yes. You can easily add the components to your existing React and Tailwind CSS projects.",
  },
  {
    question: "How customizable are the generated components?",
    answer:
      "The components are highly customizable. You can change colors, spacing, typography, layout, and content according to your design.",
  },
  {
    question: "Does PrebuiltUI support team collaboration?",
    answer:
      "Yes. The components can be shared and reused across projects, making collaboration easier for development teams.",
  },
  {
    question: "Can I try PrebuiltUI before purchasing a plan?",
    answer:
      "Yes. You can explore the available components and decide which plan works best for your project.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="
        mx-auto
        w-[calc(100%-32px)]
        max-w-[650px]
        pt-24
        md:pt-28
      "
    >
      {/* Heading */}
      <div className="mx-auto mb-10 max-w-[490px] text-center">
        <h2 className="sub-heading text-[32px] font-semibold tracking-tight text-[#2d3f5a]">
          FAQ's
        </h2>

        <p className="paragraph mt-2 text-[8px] leading-relaxed text-[#8a8d95] sm:text-[14px]">
          Looking for answers to your frequently asked questions? Check out our
          FAQ's section below to find.
        </p>
      </div>

      {/* FAQ List */}
      <div className="border-b border-[#e9e9ee]">
        {questions.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={item.question} className="faq-section border-t border-[#e9e9ee]">
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="
                  flex
                  min-h-[52px]
                  w-full
                  items-center
                  justify-between
                  gap-5
                  text-left
                  text-[8px]
                  font-medium
                  text-[#131538]
                "
              >
                <span className="faq-ques" style={{fontSize: '14px', fontWeight: '600', color: '#2d2c3d'}}>{item.question}</span>

                {/* Plus / Minus */}
                <span
                  className={`
                    flex
                    size-6
                    shrink-0
                    items-center
                    justify-center
                    text-[28px]
                    font-light
                    text-[#6a7283]
                    transition-transform
                    duration-200
                    ${isOpen ? "rotate-45" : ""}
                  `}
                >
                  +
                </span>
              </button>

              {/* Answer */}
              <div
                className={`
                  grid
                  transition-all
                  duration-300
                  ${isOpen ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]"}
                `}
              >
                <div className="overflow-hidden">
                  <p
                    className="answer-sec
                      pr-8
                      text-[13px]
                      leading-relaxed
                      text-[#8b8e97]
                    "
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;
