import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Users, TrendingUp, Handshake } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-business-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
            About Bideez
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
          <p className="text-xl text-business-gray max-w-3xl mx-auto">
            Smart Bidding, Real Results
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-3xl font-bold text-business-navy mb-6">
              Our Story
            </h3>
            <div className="space-y-6 text-lg text-business-gray leading-relaxed">
              <p>
                Bideez is a remotely managed team of experienced Business Developers, specializing in winning high-value projects on Upwork. Since 2018, we've been helping freelancers and agencies boost their success rates with targeted research, persuasive proposals, and proven bidding strategies.
              </p>
              <p>
                Our journey began with our very first client, Technology Plex, a well-known software company in Pakistan and the United States. From that first win to now partnering with clients worldwide, we've spent over 7 years refining our approach to make project acquisition smarter, faster, and more effective.
              </p>
              <p className="font-semibold text-primary">
                At Bideez, we don't just bid — we build lasting opportunities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-scale-in">
            <Card className="shadow-card hover:shadow-float transition-smooth bg-gradient-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-business-navy mb-2">7+</h4>
                <p className="text-business-gray">Years of Experience</p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-float transition-smooth bg-gradient-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-success/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <h4 className="text-2xl font-bold text-business-navy mb-2">50+</h4>
                <p className="text-business-gray">Clients Served</p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-float transition-smooth bg-gradient-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-warning/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-warning" />
                </div>
                <h4 className="text-2xl font-bold text-business-navy mb-2">$100K+</h4>
                <p className="text-business-gray">Revenue Generated</p>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-float transition-smooth bg-gradient-card">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Handshake className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-2xl font-bold text-business-navy mb-2">95%</h4>
                <p className="text-business-gray">Client Success Rate</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;