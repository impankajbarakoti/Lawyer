// src/pages/Home.jsx
import React from "react";

const Home = () => {
  return (
    <section className="bg-[#f6f4fc] py-16">
      <div className="container px-10   grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div className="space-y-9">
          <span className="bg-[#e4defb] text-[#5f40e5] px-4 py-1 rounded-md inline-block font-medium">
            We provide the experience you need
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Trusted Tax{" "}
            <span className="decoration-4 blue">
              Attorneys
            </span>{" "}
            Solve Your Tax Issues
          </h1>
          <p className="text-gray-600 max-w-lg">
            With a track record of successfully resolving tax-related issues,
            we're committed to protecting your financial interests and helping
            achieve
          </p>
          <button className="bg-[#5f40e5] hover:bg-[#482fcf] text-white px-6 py-3 rounded-md font-medium shadow-lg inline-flex items-center gap-2">
            Download Tax Guides
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Right images */}
        <div className="grid grid-cols-2 gap-6 mt-12 relative">
          {/* Top left */}
          <div className="bg-pink-200 rounded-full  w-[200px] h-[300px]   ">
            <img
              src="https://unifato.com/lawsy/demo/assets/img/images/header-img4.png"
              alt="Lawyer 1"
              className="rounded-full w-full h-full object-cover"
            />
          </div>
          {/* Top right */}
          <div className="bg-blue-100 rounded-full   w-[200px] h-[300px]">
            <img
              src="https://unifato.com/lawsy/demo/assets/img/images/header-img3.png"
              alt="Lawyer 2"
              className="rounded-full w-full object-cover"
            />
          </div>
          {/* Bottom left */}
          <div className="bg-orange-200 rounded-full  w-[200px] h-[300px]">
            <img
              src="https://unifato.com/lawsy/demo/assets/img/images/header-img5.png"
              alt="Lawyer 3"
              className="rounded-full w-full object-cover"
            />
          </div>
          {/* Bottom right */}
          <div className="bg-green-200 rounded-full  w-[200px] h-[300px]">
            <img
              src="https://unifato.com/lawsy/demo/assets/img/images/header-img6.png"
              alt="Lawyer 4"
              className="rounded-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
