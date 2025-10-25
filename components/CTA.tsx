import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/download-banner-bg.png"
          alt="Background"
          fill
          className="object-cover opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to experience seamless secure payments globally
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Say goodbye to hidden fees and hello to a powerful and reliable payment solution. 
            Join thousands of users who trust Easy Pay for their financial needs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-full text-base">
              Download the app
            </Button>
            <Button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-6 rounded-full text-base">
              Get Started now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
