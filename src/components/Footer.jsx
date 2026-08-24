function Footer() {
  return (
    <footer className="border-t border-[#f0f0f3] bg-white">
      {/* Main Footer */}
      <div
        className="
          mx-auto
          grid
          w-[calc(100%-32px)]
          max-w-[1090px]
          gap-3
          py-12
          sm:grid-cols-2
          md:grid-cols-5
        "
      >
        {/* Logo */}
        <div>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2"
          >
            <span
              className="
                grid
                size-9
                place-items-center
                rounded-lg
                bg-gradient-to-br
                from-[#6549ff]
                to-[#8a72ff]
                text-[26px]
                font-bold
                text-white
              "
              style={{
                fontFamily: "var(--font-family-1)",
                fontStyle: "italic",
              }}
            >
              m
            </span>

            <span
              className="text-[26px] font-medium text-[#2d3f5a]"
              style={{ fontFamily: "var(--font-family-1)" }}
            >
              material
            </span>
          </button>

          <p className="mt-4 max-w-[170px] text-[12px] leading-relaxed text-[#8a8d95]">
            Build beautiful, modern websites faster with production-ready
            components.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-4 text-[15px] font-semibold text-[#2d3f5a]">
            Company
          </h3>

          <FooterLink text="About us" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Our vision" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Community" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Careers" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Terms & conditions" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Privacy" style={{ fontSize: "13px", fontWeight: "500" }} />
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-4 text-[15px] font-semibold text-[#2d3f5a]">
            Account
          </h3>

          <FooterLink text="Settings" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Refund policy" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Affiliates" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Gift cards" style={{ fontSize: "13px", fontWeight: "500" }} />
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-[15px] font-semibold text-[#2d3f5a]">
            Contact
          </h3>

          <FooterLink text="Contact us" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Instagram" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="LinkedIn" style={{ fontSize: "13px", fontWeight: "500" }} />
          <FooterLink text="Github" style={{ fontSize: "13px", fontWeight: "500" }} />
        </div>

        {/* Newsletter */}
        <div className="sm:col-span-2 md:col-span-1">
          <h3 className="mb-3 text-[15px] font-semibold text-[#2d3f5a]">
            Sign up for newsletter
          </h3>

          <p className="mb-4 max-w-[210px] text-[11px] leading-relaxed text-[#858890]">
            The latest news, articles and resources, sent to your inbox weekly.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed successfully!");
            }}
            className="flex h-8 max-w-[300px]"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              className="
                min-w-0
                flex-1
                rounded-l
                border
                border-[#e3e3e8]
                bg-white
                px-2
                text-[11px]
                outline-none
                placeholder:text-[#aaa]
              "
            />

            <button
              type="submit"
              className="
                w-16
                rounded-r
                bg-gradient-to-r
                from-[#6549ff]
                to-[#8a72ff]
                text-[7px]
                font-medium
                text-white
              "
            >
              Sign up
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#ededf1]">
        <div
          className="
          foot_bottom
            mx-auto
            flex
            min-h-14
            w-[calc(100%-32px)]
            max-w-[1090px]
            flex-col
            justify-center
            gap-3
            text-[14px]
            text-[#9a9da5]
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <span>© 2025 PrebuiltUI, All rights reserved.</span>

          {/* Social */}
          <div className="social-icons flex items-center gap-4">
            <a href="#" className="transition hover:text-[#6549ff]">
              Instagram
            </a>

            <a href="#" className="transition hover:text-[#6549ff]">
              LinkedIn
            </a>

            <a href="#" className="transition hover:text-[#6549ff]">
              Github
            </a>

            <a href="#" className="transition hover:text-[#6549ff]">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Reusable Footer Link */

function FooterLink({ text, style }) {
  return (
    <button
      style={style}
      className="mb-2 block text-left text-[#858890] transition hover:text-[#6549ff]"
    >
      {text}
    </button>
  );
}

export default Footer;
