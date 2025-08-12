import { Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <footer className="bg-business-navy text-white py-16 w-full">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">B</span>
                            </div>
                            <span className="text-2xl font-bold">Bideez</span>
                        </div>
                        <p className="text-white/80 leading-relaxed mb-6">
                            Smart bidding and lead generation service run by expert Business Developers specializing in Upwork.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="https://www.linkedin.com/company/bideez"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-smooth"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                        <div className="space-y-3">
                            <button
                                onClick={() => scrollToSection("hero")}
                                className="block text-white/80 hover:text-white transition-smooth"
                            >
                                Home
                            </button>
                            <button
                                onClick={() => scrollToSection("about")}
                                className="block text-white/80 hover:text-white transition-smooth"
                            >
                                About Us
                            </button>
                            <button
                                onClick={() => scrollToSection("team")}
                                className="block text-white/80 hover:text-white transition-smooth"
                            >
                                Our Team
                            </button>
                            <button
                                onClick={() => scrollToSection("portfolio")}
                                className="block text-white/80 hover:text-white transition-smooth"
                            >
                                Success Stories
                            </button>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Services</h4>
                        <div className="space-y-3 text-white/80">
                            <p>Upwork Bidding</p>
                            <p>Lead Generation</p>
                            <p>Proposal Writing</p>
                            <p>Client Acquisition</p>
                            <p>Business Development</p>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <a href="mailto:sales@bideez.in" className="text-white/80 hover:text-white transition-smooth">
                                    sales@bideez.in
                                </a>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-primary" />
                                <a href="tel:+923333481657" className="text-white/80 hover:text-white transition-smooth">
                                    +92 333 3481657
                                </a>
                            </div>
                            <div className="flex items-center space-x-3">
                                <MapPin className="h-5 w-5 text-primary" />
                                <span className="text-white/80">Remote Team - Global Service</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-white/20 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-white/60 text-sm mb-4 md:mb-0">
                            © 2024 Bideez. All rights reserved. Built with passion for business success.
                        </p>
                        <div className="flex space-x-6 text-sm">
                            <a href="#" className="text-white/60 hover:text-white transition-smooth">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-white/60 hover:text-white transition-smooth">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;