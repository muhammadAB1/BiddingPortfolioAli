import { Linkedin } from "lucide-react";

const FloatingLinkedIn = () => {
    return (
        <div className="fixed bottom-6 right-6 z-50">
            <a
                href="https://www.linkedin.com/company/bideez"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-primary rounded-full shadow-float hover:shadow-hero flex items-center justify-center text-white transition-bounce hover:scale-110 group"
                aria-label="Visit Bideez LinkedIn Company Page"
            >
                <Linkedin className="h-6 w-6 group-hover:scale-110 transition-smooth" />
            </a>
        </div>
    );
};

export default FloatingLinkedIn;