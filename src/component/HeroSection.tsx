import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Award, Target } from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="pt-24 pb-16 bg-gradient-hero text-white w-full">
      <div className="container mx-auto px-4">
        <div className="text-center animate-fade-in">
          <div className="mb-8">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-float">
              <span className="text-3xl font-bold">B</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Smart Bidding,
              <span className="block text-gradient bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Real Results
              </span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed">
            Bideez is a smart bidding and lead generation service run by a team of expert Business Developers specializing in Upwork. We combine targeted research, compelling proposals, and proven strategies to connect you with high-value clients, saving you time and boosting your success rate.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={() => scrollToSection("portfolio")}
              className="bg-white text-business-navy hover:bg-white/90 shadow-hero transition-bounce text-lg px-8 py-3"
            >
              View Our Success Stories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-white/80">7+ years of Upwork expertise</p>
            </div>

            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
              <p className="text-white/80">$100K+ generated for clients</p>
            </div>

            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Strategy</h3>
              <p className="text-white/80">Targeted approach for each client</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;