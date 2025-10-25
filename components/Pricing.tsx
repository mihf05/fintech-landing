import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Pricing() {
  const plans = [
    {
      name: "Free Plan",
      price: "$0",
      period: "/mo",
      description: "Perfect for individuals just getting started with digital payments.",
      features: [
        "No fee for the first 30 days",
        "Up to 3% cash back on every month",
        "Basic account protection",
        "Email support"
      ],
      buttonText: "Get Free Plan",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Advanced",
      price: "$19",
      period: "/mo",
      description: "Perfect for advanced transactions with better rewards and support.",
      features: [
        "Advanced account protection",
        "Advanced transaction history",
        "Priority customer service",
        "Fraud protection coverage",
        "Advanced spending insights"
      ],
      buttonText: "Get started now",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Business",
      price: "$29",
      period: "/mo",
      description: "Perfect for business with comprehensive tools and support.",
      features: [
        "Premium account protection",
        "Unlimited transactions",
        "Detailed transaction insights",
        "Priority phone and chat support"
      ],
      buttonText: "Get Business Plan",
      buttonVariant: "outline" as const,
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
            PRICING
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Simple transparent pricing<br />no hidden fees
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 relative ${
                plan.popular 
                  ? 'bg-gray-900 text-white border-0 shadow-2xl scale-105' 
                  : 'bg-white border border-gray-200'
              }`}
            >
              {/* Plan Name */}
              <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              
              {/* Description */}
              <p className={`text-sm mb-6 ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className={`text-5xl font-bold ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.price}
                </span>
                <span className={`text-lg ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.period}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Image
                      src={plan.popular ? "/assets/icon/check-mark-white.svg" : "/assets/icon/check-mark-black.svg"}
                      alt="Check"
                      width={20}
                      height={20}
                      className="w-5 h-5 shrink-0 mt-0.5"
                    />
                    <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button 
                className={`w-full rounded-full py-6 ${
                  plan.popular 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                    : 'bg-transparent border-2 border-gray-300 text-gray-900 hover:bg-gray-50'
                }`}
              >
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
