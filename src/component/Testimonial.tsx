import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, Linkedin, User } from "lucide-react";

const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "Valentin Butiugin",
            role: "Partner | Business Leader",
            image: "https://media.licdn.com/dms/image/v2/D4D03AQHPjZh-hFgW5A/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1685880858073?e=1757548800&v=beta&t=IYa8NhMvO3vAuOX0oNkCNYQd6MFGQQ82k7ckbJt7E0o",
            date: "May 15, 2023",
            relationship: "Client",
            testimonial: "Big shoutout to Muhammad Ali and his incredible team for their outstanding support with Upwork bidding services! Their expertise and dedication helped us secure valuable projects. Highly recommend them for anyone seeking top-notch bidding assistance on Upwork!",
            tags: ["#Upwork", "#BiddingServices", "#HighlyRecommended"],
            featured: true
        },
        {
            name: "Waqar Abdul Ghaffar",
            role: "CEO & Founder @TPLEX CTO @Rhithm",
            image: "https://media.licdn.com/dms/image/v2/D4E03AQHrm-Q64Yblyg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1730386315044?e=1757548800&v=beta&t=ZH8oiU8rS-31XA63RkX3YG0kJAxhezvPVvXWbqu9CR8",
            date: "October 28, 2022",
            relationship: "Client",
            testimonial: "Undoubtedly he has a command of writing converting proposals as he has brought several projects to our company. I will recommend Ali for bidding on Upwork because he always comes up with the latest bidding techniques and always updates the proposal format according to his recent research.",
            tags: ["#ProposalWriting", "#UpworkExpert", "#RecommendedProfessional"]
        },
        {
            name: "Mr Kamran",
            role: "Digital Marketing Expert | Google Ads Specialist | SEO Specialist",
            image: "https://media.licdn.com/dms/image/v2/D4D35AQEor58K3xFeRA/profile-framedphoto-shrink_800_800/B4DZYXW1csHwAs-/0/1744148584668?e=1755529200&v=beta&t=vbzswVW5bQOsxty-nhdXNnB0Or-zggGg9YTg3m-udaM",
            date: "June 26, 2024",
            relationship: "Trainee",
            testimonial: "I have got a chance to be trained by Muhammad Ali. The training was on how to win valuable projects on Upwork. Ali has provided me with the golden tips of project selection and cover letter writing. Highly recommend!",
            tags: ["#Training", "#UpworkTips", "#ProjectSelection"]
        },
        {
            name: "Nofal Nadeem",
            role: "Founder of CyberBuddies | Building GamesVolt.io | Managing Director",
            image: "https://media.licdn.com/dms/image/v2/D4D03AQGBl6pt-SkEuQ/profile-displayphoto-shrink_800_800/B4DZee_8jiHAAc-/0/1750719253891?e=1757548800&v=beta&t=V1QtDGlyu7dIoNi3y06Lcrd8dwNa8y3GpH-FUizvkdY",
            date: "November 1, 2022",
            relationship: "Client",
            testimonial: "Muhammad Ali is very polite and nice person to work with. He is passionate about his jobs and what he committed to his clients!",
            tags: ["#Professional", "#Passionate", "#ClientCommitment"]
        },
        {
            name: "Saad Shahid",
            role: ".Net Developer at Wallsoft",
            image: "https://media.licdn.com/dms/image/v2/D4D03AQF7xZZeK2VodA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1671974463363?e=1757548800&v=beta&t=uDtBoMoB0GgbMpitPnoA5X6JYxqYp8jN1Kq-Vl_HBEA",
            date: "October 27, 2022",
            relationship: "Team Member",
            testimonial: "Such a polite nature and always there for support for his team. Always maintain a professional environment and worked with him as a freelancer and find him exactly the same in nature.",
            tags: ["#TeamSupport", "#Professional", "#GreatLeader"]
        },
        {
            name: "Farheen Fatima",
            role: "Helping brands scale inbound leads using high impact content marketing",
            image: "https://media.licdn.com/dms/image/v2/C5103AQH8iWQsAJMh-Q/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1535544223593?e=1757548800&v=beta&t=07-y6-tPrDLQ0g6NZETuvkhoJfCwnsvx1EedVokdtjc",
            date: "September 29, 2022",
            relationship: "Colleague",
            testimonial: "Muhammad Ali has always amazed me with his dedication and problem solving skills. He is highly professional in what he does.",
            tags: ["#Dedication", "#ProblemSolver", "#HighlyProfessional"]
        }
    ];

    return (
        <section id="testimonials" className="py-20 bg-business-light">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
                        Client Testimonials
                    </h2>
                    <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
                    <p className="text-xl text-business-gray max-w-3xl mx-auto">
                        What our clients and partners say about working with us
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className={`shadow-card hover:shadow-float transition-smooth bg-gradient-card animate-scale-in group ${testimonial.featured ? 'md:col-span-2 lg:col-span-1 border-2 border-primary/20' : ''}`}>
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="relative">
                                        <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-primary/10 flex items-center justify-center">
                                            {testimonial.image ? (
                                                <img
                                                    src={testimonial.image}
                                                    alt={testimonial.name}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.style.display = 'none';
                                                        target.nextElementSibling?.classList.remove('hidden');
                                                    }}
                                                />
                                            ) : (
                                                <User className="h-8 w-8 text-business-gray" />
                                            )}
                                            <div className="hidden w-full h-full bg-gradient-primary/10 flex items-center justify-center">
                                                <User className="h-8 w-8 text-business-gray" />
                                            </div>
                                        </div>
                                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                                            <Linkedin className="h-3 w-3 text-white" />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h4 className="font-bold text-business-navy text-lg">{testimonial.name}</h4>
                                        <p className="text-business-gray text-sm mb-1">{testimonial.role}</p>
                                        <div className="flex items-center gap-2 text-xs">
                                            <span className="text-business-gray">{testimonial.date}</span>
                                            <span className="text-business-gray">•</span>
                                            <Badge variant="outline" className="text-xs border-primary/20 text-primary">
                                                {testimonial.relationship}
                                            </Badge>
                                        </div>
                                    </div>

                                    {testimonial.featured && (
                                        <div className="flex">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="relative mb-4">
                                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                                    <p className="text-business-gray leading-relaxed pl-6 italic">
                                        "{testimonial.testimonial}"
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-1">
                                    {testimonial.tags.map((tag, idx) => (
                                        <Badge key={idx} variant="secondary" className="text-xs bg-primary/5 text-primary/70 border-primary/10">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;