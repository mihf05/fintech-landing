"use client";

import Image from "next/image";

export default function Partners() {
  const partners = [
    { name: "Brand A", logo: "/assets/brand-logo/brand-a.svg" },
    { name: "Brand B", logo: "/assets/brand-logo/brand-b.svg" },
    { name: "Brand C", logo: "/assets/brand-logo/brand-c.svg" },
    { name: "Brand D", logo: "/assets/brand-logo/brand-d.svg" },
    { name: "Brand E", logo: "/assets/brand-logo/brand-e.svg" },
    { name: "Brand F", logo: "/assets/brand-logo/brand-f.svg" },
    { name: "Brand G", logo: "/assets/brand-logo/brand-g.svg" },
  ];

  return (
    <section className="py-12 md:py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 animate-slide">
          {[...partners, ...partners].map((partner, index) => (
            <div key={index} className="flex items-center justify-center shrink-0">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={40}
                className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-slide {
          animation: slide 20s linear infinite;
        }
        .animate-slide:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
