import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      {/* Navbar */}
      <div className="max-w-[1090px] mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}

        <a href="#">
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-8 rounded-md text-[28px] pb-2 bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold"
              style={{
                fontFamily: "var(--font-family-1)",
                fontStyle: "italic",
              }}
            >
              m
            </div>

            <span
              className="font-medium text-[#2d3f5a] text-[25px]"
              style={{ fontFamily: "var(--font-family-1)" }}
            >
              material
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-7">
          <a
            href="#"
            className="text-[15px] text-gray-600 hover:text-purple-600"
          >
            Home
          </a>

          <a
            href="#"
            className="text-[15px] text-gray-600 hover:text-purple-600"
          >
            Products
          </a>

          <a
            href="#"
            className="text-[15px] text-gray-600 hover:text-purple-600"
          >
            Stories
          </a>

          <a
            href="#"
            className="text-[15px] text-gray-600 hover:text-purple-600"
          >
            Pricing
          </a>

          <a
            href="#"
            className="text-[15px] text-gray-600 hover:text-purple-600"
          >
            Docs
          </a>
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Sign Up */}
          <button
            className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-7 py-2 font-semibold text-white"
            style={{ fontSize: "14px" }}
          >
            Sign Up
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden flex w-9 h-9 items-center justify-center rounded-md border border-gray-200"
          >
            <div className="space-y-1">
              <span className="block w-5 h-0.5 bg-gray-700"></span>
              <span className="block w-5 h-0.5 bg-gray-700"></span>
              <span className="block w-5 h-0.5 bg-gray-700"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`
          fixed
          inset-0
          bg-black/30
          transition-opacity
          duration-300
          md:hidden
          ${isOpen ? "visible opacity-100" : "invisible opacity-0"}
        `}
      />

      {/* Right Sidebar */}
      <aside
        className={`
          fixed
          right-0
          top-0
          z-[60]
          h-screen
          w-[280px]
          max-w-[85%]
          bg-white
          shadow-2xl
          transition-transform
          duration-300
          ease-in-out
          md:hidden
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between border-b border-gray-100 px-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold">
              m
            </div>

            <span className="font-bold text-gray-800">material</span>
          </div>

          {/* Close */}
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-xl text-gray-600"
          >
            ×
          </button>
        </div>

        {/* Sidebar Menu */}
        <nav className="flex flex-col px-5 py-6">
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="border-b border-gray-100 py-4 text-sm text-gray-700 transition hover:text-purple-600"
          >
            Home
          </a>

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="border-b border-gray-100 py-4 text-sm text-gray-700 transition hover:text-purple-600"
          >
            Products
          </a>

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="border-b border-gray-100 py-4 text-sm text-gray-700 transition hover:text-purple-600"
          >
            Stories
          </a>

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="border-b border-gray-100 py-4 text-sm text-gray-700 transition hover:text-purple-600"
          >
            Pricing
          </a>

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="border-b border-gray-100 py-4 text-sm text-gray-700 transition hover:text-purple-600"
          >
            Docs
          </a>
        </nav>

        {/* Sidebar Sign Up */}
        <div className="px-5">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 py-3 text-sm font-semibold text-white"
          >
            Sign Up
          </button>
        </div>
      </aside>
    </header>
  );
}

export default Navbar;
