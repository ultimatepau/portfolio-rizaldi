import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      <div className="container mx-auto px-6 z-10">
        <div className="text-center animate-fade-in">
          <div className="animate-float mb-8">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full card-gradient p-1 shadow-glow">
              <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-4xl font-bold text-primary">
                SE
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Software Engineer
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Crafting innovative solutions with code
          </p>
          
          <p className="text-lg text-muted-foreground mb-8">
            📍 Bandung City, Indonesia
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="shadow-glow hover:scale-105 transition-smooth">
              View My Work
            </Button>
            <Button variant="outline" size="lg" className="hover:scale-105 transition-smooth">
              Get In Touch
            </Button>
          </div>
          
          <div className="flex justify-center space-x-6">
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
              <Github size={24} />
            </Button>
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
              <Linkedin size={24} />
            </Button>
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
              <Mail size={24} />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;