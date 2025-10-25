import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-purple-100 via-purple-50 to-purple-100 pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <p className="text-xs md:text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">
              EASY PAYMENT
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Pay <span className="relative inline-block">
                fast and smarter
                <Image 
                    src="/assets/hero-heading-vector.png"
                    alt=""
                    width={400}
                    height={20}
                    className="absolute -bottom-1 left-0 w-full h-auto"
                    priority
                    quality={100}
                    unoptimized
                />
            </span><br />from anywhere
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Experience the future of payments: fast, secure, and tailored for the next generation's convenience and trust.
            </p>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                <Image
                  src="/assets/apple.svg"
                  alt="Apple"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </button>

              <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                <Image
                  src="/assets/playstore.svg"
                  alt="Google Play"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10 flex items-end justify-center lg:justify-end">
              {/* Hero Man Image - Smaller size */}
              <div className="relative w-full max-w-[400px] h-[400px] md:h-[450px]">
                <div className="absolute inset-0">
                  <Image 
                    src="/assets/hero-man.png" 
                    alt="Easy Pay User" 
                    fill
                    className="object-cover object-bottom scale-x-[-1]"
                    priority
                  />
                </div>
                
                {/* Payment Received Card - Left side */}
                <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-8 bg-white p-3 md:p-4 rounded-2xl shadow-2xl z-20 border border-gray-100">
                  <p className="text-[10px] md:text-xs text-gray-500 mb-1">Payment Received</p>
                  <p className="text-xl md:text-2xl font-bold text-green-600">+$5,890.00</p>
                  <p className="text-[10px] md:text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <span>18 Jan, 2024</span>
                    <span className="text-green-500 font-semibold flex items-center gap-0.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      3,09%
                    </span>
                  </p>
                </div>
                
                {/* Team Members Card - Top Right */}
                <div className="absolute top-16 md:top-20 -right-4 md:-right-8 bg-white p-2.5 md:p-3 rounded-xl shadow-lg flex items-center gap-2 md:gap-3 z-20 border border-gray-100">
                  <div className="flex -space-x-2">
                    <Image
                      src="/assets/avatar-img-1.png"
                      alt="User 1"
                      width={28}
                      height={28}
                      className="w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-white object-cover"
                    />
                    <Image
                      src="/assets/avatar-img-2.jpg"
                      alt="User 2"
                      width={28}
                      height={28}
                      className="w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-white object-cover"
                    />
                    <Image
                      src="/assets/avatar-img-3.jpg"
                      alt="User 3"
                      width={28}
                      height={28}
                      className="w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs font-bold text-gray-900">120K+</p>
                    <p className="text-[9px] md:text-[10px] text-gray-500">Active users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
