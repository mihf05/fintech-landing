import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Shield, Bell, BarChart3, Fingerprint, Lock, HeadphonesIcon } from "lucide-react";

export default function Security() {
const securityFeatures = [
    {
        icon: <Lock className="w-10 h-10 text-blue-600" />,
        title: "Two-factor authentication",
        description: "Two layers of advanced encryption protect your financial data using advanced technology."
    },
    {
        icon: <Bell className="w-10 h-10 text-green-600" />,
        title: "Protect your money with alerts",
        description: "Receive instant alerts whenever money goes in or out, so you're always on top of your finances."
    },
    {
        icon: <BarChart3 className="w-10 h-10 text-purple-600" />,
        title: "Transaction and budget",
        description: "Detailed breakdown of transaction makes it easy to stay on top of spending and budgeting."
    },
    {
        icon: <Fingerprint className="w-10 h-10 text-indigo-600" />,
        title: "Biometric access",
        description: "Easily and instantly access app with a password or, two fingerprints, face ID or pattern login."
    },
    {
        icon: <Shield className="w-10 h-10 text-blue-600" />,
        title: "End-to-end encryption",
        description: "All transactions are protected by state-of-the-art, bank-level encryption technology."
    },
    {
        icon: <HeadphonesIcon className="w-10 h-10 text-orange-600" />,
        title: "24/7 Protection support",
        description: "Our sophisticated customer care is available around the clock to help you."
    }
];

return (
    <section id="security" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="max-w-3xl mb-12 md:mb-16">
                <p className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wide">
                    SECURITY
                </p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                    We protect your money at every step with Easy Pay
                </h2>
                <p className="text-lg text-gray-600">
                    Easy Pay employs state-of-the-art security measures and robust data encryption, ensuring your money and personal information remain safe and secure.
                </p>
            </div>

        {/* Security Features Grid with Background */}
        <div className="relative rounded-3xl overflow-hidden p-8 md:p-12">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/security-banner.png"
              alt="Security Background"
              fill
              className="object-cover object-bottom"
            />
            {/* Optional overlay for better text readability */}
            <div className="absolute inset-0 bg-white/80"></div>
          </div>

          {/* Security Features Grid */}
          <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {securityFeatures.map((feature, index) => (
              <Card key={index} className="p-6 bg-white/90 backdrop-blur-sm border-0 hover:bg-white hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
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
      </div>
    </section>
  );
}
