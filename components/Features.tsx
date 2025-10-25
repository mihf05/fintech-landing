import Image from "next/image";
import { Card } from "@/components/ui/card";

export default function Features() {
  const features = [
    {
      icon: "/assets/icon/payment.svg",
      title: "Send money globally",
      description: "Send money to friends or family, or even make it a safe, fuss-free way to pay."
    },
    {
      icon: "/assets/icon/no-fee.svg",
      title: "No hidden fees",
      description: "Enjoy total transparency and control. No tricks and no unexpected charges or fees."
    },
    {
      icon: "/assets/icon/wallet.svg",
      title: "Digital wallet",
      description: "Store money securely and manage your finances anytime from one easy-to-use app."
    },
    {
      icon: "/assets/icon/secure.svg",
      title: "Secure transactions",
      description: "Built-in multidevice platform with the highest level of security and protection."
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
            OUR FEATURES
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why choose Easy Pay for<br />effortless payments?
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
