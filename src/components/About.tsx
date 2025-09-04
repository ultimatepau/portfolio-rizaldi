import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Code, Coffee } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 subtle-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate about creating efficient, scalable solutions that make a difference
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="minimal-card">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Professional Summary</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm Muhammad Rizaldi, a dedicated software engineer with over 7 years of experience 
                  specializing in React.js and Next.js development. My passion lies in creating 
                  scalable, efficient web applications that deliver exceptional user experiences.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently pursuing my Informatics Engineering degree while continuing to build 
                  innovative solutions. Based in Bandung, Indonesia, I enjoy working with modern 
                  technologies and contributing to meaningful projects.
                </p>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-2 gap-4">
              <Card className="minimal-card">
                <CardContent className="p-4 text-center">
                  <Code className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Clean Code</p>
                  <p className="text-sm text-muted-foreground">Advocate</p>
                </CardContent>
              </Card>
              
              <Card className="minimal-card">
                <CardContent className="p-4 text-center">
                  <Coffee className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold">Coffee</p>
                  <p className="text-sm text-muted-foreground">Enthusiast</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6">
            <Card className="minimal-card">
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
                      <p className="text-muted-foreground">7+ Years in React.js & Next.js Development</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <p className="font-medium mb-3">Interests</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React.js Expert</Badge>
                    <Badge variant="secondary">Next.js Specialist</Badge>
                    <Badge variant="secondary">Full-Stack Development</Badge>
                    <Badge variant="secondary">Open Source</Badge>
                    <Badge variant="secondary">Tech Innovation</Badge>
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