import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Award, Clock, Users } from "lucide-react";

const PortfolioSection = () => {
  const portfolioItems = [
    {
      name: "Syed Gaiyoor H.",
      specialization: "Google Ads Specialist",
      image: "https://i.postimg.cc/d1smKhVm/Gaiyoor-short.png",
      earnings: "$20K+",
      jobSuccess: "93%",
      projects: "33",
      clients: "25+",
      achievements: [
        "Top Rated Badge",
        "$300K+ PPC spend managed",
        "$1M+ client revenue generated"
      ],
      description: "Our team took charge of this profile's bidding and project acquisition strategy. Through targeted proposals, consistent follow-ups, and strategic Upwork positioning, we helped this freelancer achieve outstanding results in the Google Ads niche."
    },
    {
      name: "Akasha Y.",
      specialization: "Brand Identity & Logo Design",
      image: "https://i.postimg.cc/q7dxjbfF/Akasha-short.png",
      earnings: "$70K+",
      jobSuccess: "95%",
      projects: "400+",
      clients: "Global clients",
      achievements: [
        "Top Rated Badge",
        "579 Total Hours",
        "$25/hr Rate Sustained"
      ],
      description: "We took Akasha's Upwork profile under our management to drive consistent project flow, polish his presentation, and help him attract high-paying clients through strategic bidding and lead generation."
    },
    {
      name: "Shahriyar",
      specialization: "Graphic & Brand Identity Designer",
      image: "https://i.postimg.cc/j5M6qRWV/shehriyar-short.png",
      earnings: "$15K+",
      jobSuccess: "95%+",
      projects: "40+",
      clients: "International clients",
      achievements: [
        "Top Rated Badge",
        "Premium design positioning",
        "Strong brand identity focus"
      ],
      description: "We managed the bidding, proposal strategy, and client communication for Shahriyar's Upwork profile. By targeting high-value design projects and refining portfolio presentation, we achieved exceptional results."
    },
    {
      name: "Muaqib",
      specialization: "Full Stack Web Developer",
      image: "https://i.postimg.cc/rpCCb1Mw/Muaqib-short.png",
      earnings: "$18K+",
      jobSuccess: "97%",
      projects: "45+",
      clients: "Worldwide clients",
      achievements: [
        "Top Rated Plus Status",
        "Tech niche specialization",
        "Consistent client pipeline"
      ],
      description: "Through strategic bidding, optimized proposals, and tailored project selection, we scaled Abdul Hadi's Upwork profile to new heights with a focus on full-stack development solutions."
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-business-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
            Success Stories
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
          <p className="text-xl text-business-gray max-w-3xl mx-auto">
            Real results from our clients who trusted us with their Upwork success
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="shadow-card hover:shadow-float transition-smooth bg-gradient-card overflow-hidden animate-scale-in group">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="aspect-square bg-gradient-primary/10 flex items-center justify-center overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                    <div className="hidden w-full h-full bg-gradient-primary/5 flex items-center justify-center">
                      <div className="text-center p-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <TrendingUp className="h-8 w-8 text-primary" />
                        </div>
                        <h4 className="font-bold text-business-navy">{item.name}</h4>
                        <p className="text-primary text-sm">{item.specialization}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="text-xl font-bold text-business-navy mb-1">{item.name}</h3>
                      <p className="text-primary font-semibold text-sm">{item.specialization}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <TrendingUp className="h-4 w-4 text-success mr-1" />
                          <span className="font-bold text-success">{item.earnings}</span>
                        </div>
                        <p className="text-xs text-business-gray">Total Earnings</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Award className="h-4 w-4 text-warning mr-1" />
                          <span className="font-bold text-warning">{item.jobSuccess}</span>
                        </div>
                        <p className="text-xs text-business-gray">Job Success</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Clock className="h-4 w-4 text-primary mr-1" />
                          <span className="font-bold text-primary">{item.projects}</span>
                        </div>
                        <p className="text-xs text-business-gray">Projects</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Users className="h-4 w-4 text-business-navy mr-1" />
                          <span className="font-bold text-business-navy">{item.clients}</span>
                        </div>
                        <p className="text-xs text-business-gray">Clients</p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {item.achievements.map((achievement, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs bg-success/10 text-success border-success/20">
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="px-6 pb-6">
                  <p className="text-business-gray text-sm leading-relaxed">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;