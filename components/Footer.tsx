import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    const footerLinks = {
        "Direct links": [
            { name: "Features", href: "#features" },
            { name: "Pricing", href: "#pricing" },
            { name: "Security", href: "#security" },
            { name: "Testimonials", href: "#testimonials" }
        ],
        "Other pages": [
            { name: "Privacy policy", href: "#" },
            { name: "Terms of use", href: "#" },
            { name: "Cookies", href: "#" }
        ]
    };

    return (
        <footer className="bg-gray-50 py-12 md:py-16 border-t border-gray-200 relative overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 pointer-events-none">
                <Image
                    src="/assets/footer-elips.svg"
                    alt=""
                    fill
                    className="object-cover opacity-50"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-4 gap-8 md:gap-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Image
                                src="/assets/logo.png"
                                alt="Easy Pay"
                                width={32}
                                height={32}
                                className="w-8 h-8"
                            />
                            <span className="text-xl font-bold text-gray-900">Easy Pay</span>
                        </Link>
                        <p className="text-gray-600 text-sm max-w-sm">
                            Experience hassle-free transactions anytime, anywhere with Easy Pay. 
                            Your trusted partner for secure digital payments.
                        </p>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 className="font-bold text-gray-900 mb-4">{title}</h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link 
                                            href={link.href}
                                            className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                    <p className="text-center text-sm text-gray-600">
                        Easy Pay © 2024. All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}
