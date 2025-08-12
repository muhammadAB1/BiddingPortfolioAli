import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ExternalLink, BookOpen } from "lucide-react";

const BlogSection = () => {
  const blogs = [
    {
      title: "The Purpose of the Communication Management Plan",
      image: "https://media.licdn.com/dms/image/v2/D4D12AQF--fsVJc79iQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1737373813809?e=1760572800&v=beta&t=xXALcOxijNedNASTIijS20MNiix1cIWlIRtRmJzzKG8",
      excerpt: "Working in a waterfall or predictive project management environment, I've encountered countless planning documents. Yet, amidst all these structured processes, I found myself struggling with one of the most critical aspects of project success: communication.",
      url: "https://www.linkedin.com/pulse/purpose-communication-management-plan-muhammad-ali-eqqdf",
      category: "Project Management",
      readTime: "8 min read",
      featured: true
    },
    {
      title: "Ethical Strategies for Obtaining Reviews on Upwork: Tips for Fresh Profiles",
      image: "https://media.licdn.com/dms/image/v2/D4D12AQGtHQLlx0djRw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1683810386084?e=1760572800&v=beta&t=1wRgdwlRxzDROoG2WpGOghc1-dTaEiyt39djxp6S6qE",
      excerpt: "As a freelancer on Upwork, winning contracts and closing leads can be challenging, especially for those with fresh profiles. Learn ethical and effective methods for building trust and credibility on the platform.",
      url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7062413454795505664/",
      category: "Upwork Strategy",
      readTime: "6 min read"
    },
    {
      title: "Building Trust in Digital Business Development",
      image: null,
      excerpt: "In an increasingly digital world, building trust with clients has become more challenging yet more important than ever. Discover strategies for establishing credibility and long-term relationships in remote business environments.",
      url: "#",
      category: "Business Development",
      readTime: "5 min read"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-business-navy mb-6">
            Latest Insights
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-6"></div>
          <p className="text-xl text-business-gray max-w-3xl mx-auto">
            Expert insights on business development, project management, and freelancing success
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Card key={index} className={`shadow-card hover:shadow-float transition-smooth bg-gradient-card overflow-hidden animate-scale-in group ${blog.featured ? 'lg:col-span-2 lg:row-span-1' : ''}`}>
              <CardContent className="p-0">
                <div className={`${blog.featured ? 'lg:grid lg:grid-cols-2' : ''}`}>
                  <div className="relative overflow-hidden">
                    <div className="aspect-video bg-gradient-primary/10 flex items-center justify-center">
                      {blog.image ? (
                        <img 
                          src={blog.image} 
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : (
                        <div className="text-center p-4">
                          <BookOpen className="h-12 w-12 text-primary mx-auto mb-2" />
                          <p className="text-business-gray text-sm">Article Preview</p>
                        </div>
                      )}
                      <div className="hidden w-full h-full bg-gradient-primary/10 flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-primary" />
                      </div>
                    </div>
                    
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-white">
                        {blog.category}
                      </Badge>
                    </div>
                    
                    {blog.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-warning text-white">
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-business-gray mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Recent</span>
                      </div>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-business-navy mb-4 line-clamp-2 group-hover:text-primary transition-smooth">
                      {blog.title}
                    </h3>
                    
                    <p className="text-business-gray leading-relaxed mb-6 line-clamp-3">
                      {blog.excerpt}
                    </p>
                    
                    <Button 
                      asChild
                      variant="outline"
                      className="w-full border-primary/20 text-primary hover:bg-primary hover:text-white transition-smooth"
                    >
                      <a 
                        href={blog.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        Read Full Article
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            asChild
            className="bg-gradient-primary text-white hover:shadow-float transition-smooth"
          >
            <a 
              href="https://www.linkedin.com/in/talibji/recent-activity/all/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View More Articles on LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;