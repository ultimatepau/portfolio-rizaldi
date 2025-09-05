import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Smartphone, Globe, ShoppingCart } from "lucide-react";
import project1 from "@/assets/int.webp";
import project2 from "@/assets/fab.webp";
import project3 from "@/assets/project-placeholder-3.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Subsidi Tepat MyPertamina",
      description: "A dedicated web platform for obtaining a QR code to purchase subsidized fuel. The site offers a simple, secure registration process and instant QR code generation, streamlining the experience at the gas station.",
      image: project1,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "NextJS", "Redux", "ECMAScript", "Tailwind CSS"],
      liveUrl: "https://subsiditepat.mypertamina.id",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Digistar Internship Telkom",
      description: "A web platform dedicated to Telkom's corporate internship recruitment, connecting students with valuable opportunities. It features a streamlined application process and a centralized dashboard for recruiters to manage all applications efficiently, from submission to selection.",
      image: project1,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "NextJS", "Redux", "ECMAScript", "Tailwind CSS"],
      liveUrl: "https://internship.telkom.co.id/",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Portal Tenaga Kerja Penunjang",
      description: "A full-cycle HR platform for end-to-end employee management, from recruitment to resignation. It streamlines onboarding, centralizes data, and automates processes for a more efficient workflow.",
      image: project2,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React Native", "ECMAScript", "Redux", "Tailwind CSS"],
      liveUrl: "https://tkp.ddbtelkom.id/",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Knowledge Repository", 
      description: "A collaborative web application for knowledge sharing among employees. It provides a centralized repository for documents, articles, and best practices, complete with robust search and version control.",
      image: project3,
      icon: <ShoppingCart className="w-6 h-6" />,
      technologies: ["React", "Redux", "Redux Saga", "Tailwind CSS", "Vercel"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Infinite",
      description: "A unified internal portal that consolidates applications for talent, legal, and etc. This single platform streamlines cross-divisional workflows and enhances collaboration by providing centralized access to critical tools.",
      image: project1,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React","Vite", "Typescript", "Tailwind CSS", "Apexcharts", "Redux"],
      liveUrl: "https://infinite.telkom-digital.id/",
      githubUrl: "#",
      featured: false
    },
    {
      title: "FAB Digital Telkom",
      description: "A comprehensive web platform for end-to-end Fulfillment, Assurance, and Billing management. The platform leverages APIs and modern web applications to automate and streamline processes, ensuring efficient workflows and accurate data.",
      image: project2,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
      liveUrl: "https://fab.telkom.co.id/v4",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Odissey Platform",
      description: "The Online Digital Settlement & Revenue Assurance System (Odissey) is a digital platform from Telkom Indonesia to manage end-to-end reconciliation and settlement processes for Telkom's digital services.",
      image: project3,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://odissey.digipart.id/",
      githubUrl: "#",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </div>
        
        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Featured Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="minimal-card hover:shadow-card-hover transition-smooth group overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover object-top transition-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-smooth" />
                </div>
                
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary">
                    {project.icon}
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button onClick={() => window.open(project.liveUrl, '_blank')} size="sm" className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    {/* <Button variant="outline" size="sm" className="flex-1">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button> */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">Other Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card key={index} className="minimal-card hover:shadow-card-hover transition-smooth group">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-primary text-lg">
                    {project.icon}
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button disabled={project.liveUrl === "#"} onClick={() => window.open(project.liveUrl, '_blank')} size="sm" className="flex-1 text-xs">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Link Application
                    </Button>
                    {/* <Button variant="outline" size="sm" className="flex-1 text-xs">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button> */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
