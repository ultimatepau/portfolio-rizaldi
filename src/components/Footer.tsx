import { Button } from "@/components/ui/button";
import { Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={scrollToTop}
            className="mb-6 hover:scale-110 transition-smooth"
          >
            <ArrowUp size={20} />
          </Button>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-primary mb-2">Muhammad Rizaldi</h3>
            <p className="text-muted-foreground">
              Software Engineer specialized in React.js & Next.js
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>using React & TypeScript</span>
          </div>
          
          <div className="mt-4 text-sm text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;