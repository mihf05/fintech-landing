"use client";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function Testimonials() {
  const testimonials = [
    {
      rating: 4,
      text: "Discover a payment app focused on simplicity and transparency. Enjoy a seamless experience with no hidden fees, providing clarity and ease in every transaction. It’s designed to put you in control of your payments.",
      author: "Daniel Thompson",
      role: "Product Designer",
      avatar: "/assets/avatar-img-1.png",
    },
    {
      rating: 4,
      text: "Amazing experience! The design and functionality exceeded my expectations.",
      author: "Ava Johnson",
      role: "Product Designer",
      avatar: "/assets/avatar-img-2.png",
    },
    {
      rating: 4,
      text: "A game-changer in the fintech world. The user-friendly interface and seamless transactions make it a must-have app.",
      author: "Michael Brown",
      role: "Product Manager",
      avatar: "/assets/avatar-img-3.png",
    },
    {
      rating: 4,
      text: "Easy Pay transformed the way I handle finances. Intuitive and fee structure make it a reliable solution.",
      author: "Sophia Davis",
      role: "Designer",
      avatar: "/assets/avatar-img-4.png",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-slide functionality
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Slide every 5 seconds

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [testimonials.length]);

  // Handle slide change with arrows
  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-10 items-start">
        {/* Left section */}
        <div className="lg:w-1/2">
          <p className="text-sm font-semibold text-purple-600 mb-3 uppercase tracking-wide">
            TESTIMONIAL
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-snug">
            We’ve built trust with reviews from real users
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Boost your credibility by featuring genuine testimonials from real
            users, showcasing their positive experiences and satisfaction with
            Monks Pay services.
          </p>
          {/* Arrows */}
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft className="h-5 w-5 text-gray-700" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center bg-black text-white rounded-full hover:bg-gray-800 transition"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Right section (slider) */}
        <div className="lg:w-1/2">
          <div className="relative overflow-hidden">
            <div
              ref={sliderRef}
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((item, index) => (
                <Card
                  key={index}
                  className="w-full shrink-0 bg-white shadow-sm border border-gray-200 p-6 rounded-2xl"
                >
                  <CardContent className="p-0">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < item.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-6">{item.text}</p>
                    <div className="flex items-center gap-4">
                      <Image
                        src={item.avatar}
                        alt={item.author}
                        width={48}
                        height={48}
                        className="rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">{item.author}</h4>
                        <p className="text-sm text-gray-600">{item.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}