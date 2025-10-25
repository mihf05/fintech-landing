import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HowItWorks() {
  const steps = [
    {
      icon: "/assets/icon/download.svg",
      title: "Download Easy Pay",
      description: "Get the free Easy Pay app, from your store Android or iOS. It takes less than a minute to open a free."
    },
    {
      icon: "/assets/icon/bank-card.png",
      title: "Link your bank or card",
      description: "It only takes a few seconds to link a bank account, credit or debit card, or use the wallet of your choice."
    },
    {
      icon: "/assets/icon/card-paying.png",
      title: "Start saving",
      description: "You're all set to send and receive money, make instant payments, or transfer money globally."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Make payments, transfers, and more in 3 simple steps
            </h2>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-base">
              Get started now
            </Button>
          </div>

          {/* Right Content - Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <Card key={index} className="p-6 bg-white border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex gap-4">
                  <div className="shrink-0 w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    <Image
                      src={step.icon}
                      alt={step.title}
                      width={32}
                      height={32}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-12">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden">
            <Image
              src="/assets/guide-large-image.jpg"
              alt="How It Works Guide"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
