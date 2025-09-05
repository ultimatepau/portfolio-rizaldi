import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";
import me from "@/assets/me.jpeg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-6 z-10">
        <div className="text-center animate-fade-in">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-primary/5 border border-border p-1">
              <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-4xl font-bold text-primary">
                <img src={me} className="w-full h-full" style={{ borderRadius: 'inherit' }} />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary">
            Muhammad Rizaldi
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Software Engineer with 7+ years of expertise in React.js & Next.js
          </p>
          
          <p className="text-lg text-muted-foreground mb-8">
            📍 Bandung City, Indonesia
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button onClick={() => {
              const projectsSection = document.getElementById('projects');
              const navHeight = document.querySelector('nav').clientHeight;
              // Periksa apakah elemen tersebut ada
              if (projectsSection) {
                // Dapatkan posisi vertikal elemen dari bagian atas dokumen
                const yPosition = projectsSection.offsetTop;
                
                // Gulir ke posisi tersebut dengan efek smooth
                window.scrollTo({
                  top: yPosition - navHeight,
                  behavior: 'smooth'
                });
              }
            }} size="lg" className="hover:scale-105 transition-smooth">
              View My Work
            </Button>
            <Button onClick={() => window.open('https://wa.me/628558332124', '_blank')} variant="outline" size="lg" className="hover:scale-105 transition-smooth">
              Get In Touch
            </Button>
          </div>
          
          <div className="flex justify-center space-x-6">
            <Button onClick={() => window.open('https://github.com/ultimatepau', '_blank')} variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
              <Github size={24} />
            </Button>
            <Button onClick={() => window.open('https://www.linkedin.com/in/mrizaldi/', '_blank')} variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
              <Linkedin size={24} />
            </Button>
            <Button onClick={() => window.open('mailto:mrizaldi2@gmail.com')} variant="ghost" size="icon" className="hover:scale-110 transition-smooth">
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