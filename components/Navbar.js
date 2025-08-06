import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-[#051822] text-white w-full flex justify-between px-4 py-4 z-auto z-[50]">
      <div className="text-xl p-2">PaperCupMachine.co.in</div>
      <ul className="flex gap-6 cursor-pointer">
        <li className="space-x-2 hover:scale-105 transition-all duration-400 rounded-md p-2">
          info@papercupmachine.co.in
        </li>
        <li className="flex items-center space-x-2 hover:scale-105 transition-all duration-400 blink-bg rounded-md p-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="lucide lucide-phone h-5 w-5 text-[#d69268] mr-2"
          >
            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
          </svg>
          +91 95494 44484
        </li>
        <button className="inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-4 py-2 bg-[#7c5841] hover:bg-[#7c5841] text-white hover:scale-105 transition-all duration-300">
          Request a Quote
        </button>
      </ul>
    </nav>
  );
};

export default Navbar;
