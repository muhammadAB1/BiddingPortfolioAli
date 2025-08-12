import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Award, Users, TrendingUp } from "lucide-react";

const CEOSection = () => {
  return (
    <section id="ceo" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
            Leadership
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
          <p className="text-xl text-business-gray max-w-3xl mx-auto">
            Meet the visionary leading Bideez to new heights
          </p>
        </div>

        <Card className="max-w-6xl mx-auto shadow-hero bg-gradient-card overflow-hidden animate-scale-in">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative bg-gradient-primary/10 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-float bg-white">
                    <img 
                      src="https://i.postimg.cc/zBXtvHtX/Ali.png" 
                      alt="Muhammad Ali"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-full bg-gradient-primary/20 flex items-center justify-center">
                      <Users className="h-16 w-16 text-primary" />
                    </div>
                  </div>
                  <a 
                    href="https://www.linkedin.com/in/talibji/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-smooth"
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
              
              <div className="p-8 lg:p-12">
                <div className="mb-6 relative]">
                  <h3 className="text-3xl font-bold text-business-navy mb-2">Muhammad Ali</h3>
                  <p className="text-xl text-primary font-semibold mb-4">CEO & Business Development Manager</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge className="bg-primary/10 text-primary border-primary/20">PSM 1</Badge>
                    <Badge className="bg-primary/10 text-primary border-primary/20">PMP</Badge>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Upwork Specialist</Badge>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Team Lead</Badge>
                  </div>
                </div>
                
                <div className="space-y-4 text-business-gray leading-relaxed text-left">
                  <p>
                    At Bideez, I lead strategic sales and marketing initiatives, focusing on expanding our presence into LinkedIn lead generation through SEO, Google Ads, and cold calling. I believe that while AI is transforming many industries, the art and strategy of sales will always remain essential.
                  </p>
                  
                  <p>
                    Previously at Wallsoft Technologies Pvt Ltd, I played a key role in business development and project coordination, driving growth in fintech-focused software solutions and implementing platforms like Odoo for diverse business needs.
                  </p>
                  
                  <p>
                    At Clickysoft, where I currently serve as a Business Developer, I focus on securing high-value software projects on Upwork and managing client relationships to ensure smooth project execution.
                  </p>
                  
                  <p>
                    My journey began at Tplex, where I worked as a Project Coordinator and Business Developer, honing my skills in Upwork bidding, proposal writing, and client communication to win international projects.
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-business-navy">7+ Years</p>
                    <p className="text-xs text-business-gray">Experience</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-success/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <Users className="h-6 w-6 text-success" />
                    </div>
                    <p className="text-sm font-semibold text-business-navy">50+ Teams</p>
                    <p className="text-xs text-business-gray">Led</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-12 h-12 bg-warning/10 rounded-full mx-auto mb-2 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-warning" />
                    </div>
                    <p className="text-sm font-semibold text-business-navy">$1M+</p>
                    <p className="text-xs text-business-gray">Revenue</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default CEOSection;