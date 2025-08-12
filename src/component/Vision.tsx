import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Globe, TrendingUp, Users } from "lucide-react";

const VisionSection = () => {
    return (
        <section id="vision" className="py-20 bg-gradient-hero text-white w-full">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Vision</h2>
                    <div className="w-20 h-1 bg-white/30 mx-auto mb-8"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-slide-up">
                        <div className="mb-8">
                            <div className="w-16 h-16 bg-white/10 rounded-full mb-6 flex items-center justify-center">
                                <Lightbulb className="h-8 w-8" />
                            </div>
                            <h3 className="text-3xl font-bold mb-6">The Future of Sales</h3>
                            <p className="text-xl leading-relaxed text-white/90 mb-6">
                                To become a leading global provider of LinkedIn lead generation services, expanding into SEO, Google Ads, and cold calling.
                            </p>
                            <p className="text-lg leading-relaxed text-white/80">
                                While AI is transforming industries and replacing many professions, we believe sales will always be essential because building trust, understanding human needs, and closing deals require the human touch.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-scale-in">
                        <Card className="bg-white/10 backdrop-blur-sm border-white/20 shadow-float hover:shadow-hero transition-smooth">
                            <CardContent className="p-6 text-center">
                                <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <Globe className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-bold mb-2">Global Expansion</h4>
                                <p className="text-white/80 text-sm">Expanding our services worldwide to serve clients across all continents</p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white/10 backdrop-blur-sm border-white/20 shadow-float hover:shadow-hero transition-smooth">
                            <CardContent className="p-6 text-center">
                                <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <TrendingUp className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-bold mb-2">Service Growth</h4>
                                <p className="text-white/80 text-sm">Expanding into SEO, Google Ads, and cold calling services</p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white/10 backdrop-blur-sm border-white/20 shadow-float hover:shadow-hero transition-smooth">
                            <CardContent className="p-6 text-center">
                                <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-bold mb-2">Human Touch</h4>
                                <p className="text-white/80 text-sm">Maintaining the essential human element in an AI-driven world</p>
                            </CardContent>
                        </Card>

                        <Card className="bg-white/10 backdrop-blur-sm border-white/20 shadow-float hover:shadow-hero transition-smooth">
                            <CardContent className="p-6 text-center">
                                <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <Lightbulb className="h-6 w-6 text-white" />
                                </div>
                                <h4 className="text-lg font-bold mb-2">Innovation</h4>
                                <p className="text-white/80 text-sm">Leading the industry with innovative sales and marketing strategies</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionSection;