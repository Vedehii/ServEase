import React from "react";
import heroImage from '../assets/hero/hero.jpg';
const CheckIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
    />
  </svg>
);

const ArrowRightIcon = ({ className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
    />
  </svg>
);

const Hero = () => {
  return (
    <div className="py-12 md:py-20">
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight">
          <span className="block">Find. Compare.</span>
          <span className="block text-amber-800"> Connect. Get it done</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
          Discover reliable service providers near you. Compare prices, check ratings, and get your tasks done with ease.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-12 items-center">
        <div className="lg:col-span-2 order-2 lg:order-1 bg-white p-8 rounded-3xl shadow-lg border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Why Choose Us?</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <CheckIcon className="w-7 h-7 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-800">Easy to Book</h3>
                <p className="text-slate-500 text-sm">
                  Schedule your cleaning in just 60 seconds.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <CheckIcon className="w-7 h-7 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-800">Verified Professionals</h3>
                <p className="text-slate-500 text-sm">
                  All our housekeepers are vetted and experienced.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <CheckIcon className="w-7 h-7 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-800">Secure Payments</h3>
                <p className="text-slate-500 text-sm">
                  Pay securely online after the cleaning is complete.
                </p>
              </div>
            </li>
            <li className="flex items-start">
              <CheckIcon className="w-7 h-7 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-800">Guaranteed Quality</h3>
                <p className="text-slate-500 text-sm">
                  We stand by our service with a satisfaction guarantee.
                </p>
              </div>
            </li>
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-teal-500 text-white font-bold rounded-full shadow-md hover:bg-teal-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              Book a Service
            </a>
            <a
              href="#learn-more"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="lg:col-span-3 order-1 lg:order-2">
          <div className="aspect-w-4 aspect-h-5 sm:aspect-w-16 sm:aspect-h-10 lg:aspect-w-4 lg:aspect-h-5">
            <img
              src={heroImage}
              alt="A clean and modern living room"
              className="w-full h-full object-cover rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-24 bg-[#fffdee] text-white rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center">
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="border-b sm:border-b-0 sm:border-r border-slate-600 pb-6 sm:pb-0 sm:pr-6 last:border-0">
              <p className="text-5xl lg:text-6xl font-extrabold text-teal-400">10+</p>
              <span className="mt-2 block text-slate-300">Services Offered</span>
            </div>
            <div className="border-b sm:border-b-0 sm:border-r border-slate-600 pb-6 sm:pb-0 sm:pr-6 last:border-0">
              <p className="text-5xl lg:text-6xl font-extrabold text-teal-400">150k+</p>
              <span className="mt-2 block text-slate-300">Happy Users</span>
            </div>
            <div className="pb-6 sm:pb-0">
              <p className="text-5xl lg:text-6xl font-extrabold text-teal-400">3k+</p>
              <span className="mt-2 block text-slate-300">Professionals</span>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold leading-tight text-teal-400">
              Ready to get your work done?
            </h2>
            <a
              href="#booking"
              className="mt-4 inline-flex items-center text-teal-400 font-semibold group"
            >
              Let's get started
              <ArrowRightIcon className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
