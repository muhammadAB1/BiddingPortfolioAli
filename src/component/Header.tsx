import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold text-business-navy">Bideez</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("hero")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("team")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              Portfolio
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              Testimonials
            </button>
            <button 
              onClick={() => scrollToSection("blog")}
              className="text-business-gray hover:text-primary transition-smooth"
            >
              Blog
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-primary text-white hover:shadow-float transition-smooth"
            >
              Contact
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("hero")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("team")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                Team
              </button>
              <button 
                onClick={() => scrollToSection("portfolio")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                Portfolio
              </button>
              <button 
                onClick={() => scrollToSection("testimonials")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                Testimonials
              </button>
              <button 
                onClick={() => scrollToSection("blog")}
                className="text-left text-business-gray hover:text-primary transition-smooth"
              >
                Blog
              </button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-primary text-white w-fit"
              >
                Contact
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;