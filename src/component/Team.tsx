import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, User } from "lucide-react";

const TeamSection = () => {
    const teamMembers = [
        {
            name: "Muhammad Ali",
            role: "CEO & Business Development Manager",
            image: "https://i.postimg.cc/zBXtvHtX/Ali.png",
            linkedin: "https://www.linkedin.com/in/talibji/",
            description: "Visionary leader with 7+ years of experience in driving business growth and building high-performing remote teams. Expert in crafting winning strategies for project acquisition and long-term client relationships.",
            specialties: ["Business Development", "Team Leadership", "Strategic Planning"]
        },
        {
            name: "Abrar",
            role: "Senior Business Executive & Web Developer",
            image: "https://i.postimg.cc/zGKPcrH5/Abrar.png",
            linkedin: "#",
            description: "Combines strong business acumen with exceptional web development skills to deliver tailored digital solutions. Skilled in managing client relationships while building functional, scalable websites.",
            specialties: ["Web Development", "Client Relations", "Digital Solutions"]
        },
        {
            name: "Sarah",
            role: "Senior Upwork Bidder, Artist & Graphic Designer",
            image: "https://i.postimg.cc/MHgd9PWv/Sarah.jpg",
            linkedin: "#",
            description: "A creative professional who blends business expertise with artistic vision. Specializes in crafting compelling proposals and delivering stunning visual designs.",
            specialties: ["Graphic Design", "Proposal Writing", "Creative Strategy"]
        },
        {
            name: "Hasan",
            role: "Senior Upwork Bidder & Marketing Head",
            image: "https://i.postimg.cc/7LNtqnNW/Hasan.png",
            linkedin: "#",
            description: "Strategic thinker with a flair for persuasive communication and client engagement. Leads marketing initiatives that amplify brand reach and conversion rates.",
            specialties: ["Marketing Strategy", "Client Engagement", "Communication"]
        },
        {
            name: "Shafaq",
            role: "Business Developer & Sales Head",
            image: "https://i.postimg.cc/C1PvqMXC/Shafaq.jpg",
            linkedin: "#",
            description: "Results-driven professional focused on generating high-value leads and closing impactful deals. Expert in aligning sales strategies with business goals for maximum growth.",
            specialties: ["Sales Strategy", "Lead Generation", "Business Growth"]
        }
    ];

    return (
        <section id="team" className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
                        Meet Our Expert Team
                    </h2>
                    <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
                    <p className="text-xl text-business-gray max-w-3xl mx-auto">
                        Our diverse team of specialists brings together years of experience in business development, design, and strategy
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <Card key={index} className="shadow-card hover:shadow-float transition-smooth bg-gradient-card overflow-hidden animate-scale-in group">
                            <CardContent className="p-0">
                                <div className="relative">
                                    <div className="aspect-square bg-gradient-primary/10 flex items-center justify-center overflow-hidden">
                                        {member.image ? (
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement;
                                                    target.style.display = 'none';
                                                    target.nextElementSibling?.classList.remove('hidden');
                                                }}
                                            />
                                        ) : (
                                            <User className="h-20 w-20 text-business-gray" />
                                        )}
                                        <div className="hidden absolute inset-0 bg-gradient-primary/10 flex items-center justify-center">
                                            <User className="h-20 w-20 text-business-gray" />
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4">
                                        <a
                                            href={member.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-smooth shadow-card"
                                        >
                                            <Linkedin className="h-5 w-5" />
                                        </a>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-business-navy mb-2">{member.name}</h3>
                                    <p className="text-primary font-semibold mb-4">{member.role}</p>
                                    <p className="text-business-gray text-sm mb-4 leading-relaxed">{member.description}</p>

                                    <div className="flex flex-wrap gap-2">
                                        {member.specialties.map((specialty, idx) => (
                                            <Badge key={idx} variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                                                {specialty}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;