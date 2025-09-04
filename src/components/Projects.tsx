import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Smartphone, Globe, ShoppingCart } from "lucide-react";
import project1 from "@/assets/project-placeholder-1.jpg";
import project2 from "@/assets/project-placeholder-2.jpg";
import project3 from "@/assets/project-placeholder-3.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Task Management Dashboard",
      description: "A comprehensive task management application with real-time collaboration features, built using React and Node.js. Features include drag-and-drop task organization, team collaboration, and progress tracking.",
      image: project1,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Socket.io", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Mobile Banking App",
      description: "A secure mobile banking application with biometric authentication, transaction history, and budget tracking. Built with React Native and integrated with secure payment gateways.",
      image: project2,
      icon: <Smartphone className="w-6 h-6" />,
      technologies: ["React Native", "TypeScript", "Firebase", "Stripe API", "Redux", "Expo"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "E-Commerce Platform", 
      description: "Full-stack e-commerce solution with inventory management, payment processing, and admin dashboard. Features include product search, shopping cart, and order tracking.",
      image: project3,
      icon: <ShoppingCart className="w-6 h-6" />,
      technologies: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS", "Vercel"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Real-time Chat Application",
      description: "A modern chat application with real-time messaging, file sharing, and group chat functionality. Built with React and Socket.io for seamless communication.",
      image: project1,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "Socket.io", "Express.js", "MongoDB", "JWT", "Material-UI"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing projects and skills. Built with modern web technologies and optimized for performance and SEO.",
      image: project2,
      icon: <Globe className="w-6 h-6" />,
      technologies: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Weather Forecast App",
      description: "A mobile weather application with location-based forecasts, severe weather alerts, and detailed weather analytics. Features beautiful UI and smooth animations.",
      image: project3,
      icon: <Smartphone className="w-6 h-6" />,
      technologies: ["Flutter", "Dart", "Weather API", "Google Maps", "Firebase", "Bloc"],
      liveUrl: "#",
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
              <Card key={index} className="card-gradient border-border shadow-elegant hover:shadow-glow transition-smooth group overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-smooth" />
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
                    <Button size="sm" className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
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
              <Card key={index} className="card-gradient border-border shadow-elegant hover:shadow-glow transition-smooth group">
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
                    <Button size="sm" className="flex-1 text-xs">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 text-xs">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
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
