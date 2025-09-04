import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Code, Coffee } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating efficient, scalable solutions that make a difference
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="card-gradient border-border shadow-elegant">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Professional Summary</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm a dedicated software engineer with a passion for creating innovative solutions. 
                  My journey in technology began with curiosity and has evolved into expertise across 
                  multiple domains of software development.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Based in the vibrant tech community of Bandung, Indonesia, I enjoy collaborating 
                  with teams to build products that solve real-world problems and enhance user experiences.
                </p>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="card-gradient border-border">
                <CardContent className="p-4 text-center">
                  <Code className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Clean Code</p>
                  <p className="text-sm text-muted-foreground">Advocate</p>
                </CardContent>
              </Card>
              
              <Card className="card-gradient border-border">
                <CardContent className="p-4 text-center">
                  <Coffee className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Coffee</p>
                  <p className="text-sm text-muted-foreground">Enthusiast</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6">
            <Card className="card-gradient border-border shadow-elegant">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-6 text-primary">Personal Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">Bandung City, West Java, Indonesia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-medium">Experience</p>
                      <p className="text-muted-foreground">3+ Years in Software Development</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <p className="font-medium mb-3">Interests</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Open Source</Badge>
                    <Badge variant="secondary">AI/ML</Badge>
                    <Badge variant="secondary">Mobile Development</Badge>
                    <Badge variant="secondary">Cloud Computing</Badge>
                    <Badge variant="secondary">Tech Community</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;