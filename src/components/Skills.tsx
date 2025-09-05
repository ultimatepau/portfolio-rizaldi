import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Database, Cloud, Smartphone, Globe, Server } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe className="w-6 h-6" />,
      skills: [
        "React.js",
        "Next.js", 
        "TypeScript",
        "JavaScript",
        "Tailwind CSS"
      ]
    },
    {
      title: "Backend Development", 
      icon: <Server className="w-6 h-6" />,
      skills: [
        "Laravel",
        "Lumen",
        "CodeIgniter",
        "PHP",
        "Express",
        "REST API",
        // "GraphQL"
      ]
    },
    {
      title: "Database & Storage",
      icon: <Database className="w-6 h-6" />,
      skills: [
        "PostgreSQL",
        "MySQL",
        // "Redis",
        // "Prisma",
        // "Supabase",
        "Firebase"
      ]
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      skills: [
        "React Native",
        // "Flutter",
        // "Expo",
        // "Android Development",
        // "iOS Development"
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-6 h-6" />,
      skills: [
        // "AWS",
        "Vercel",
        "Docker",
        "Git & GitHub",
        "CI/CD",
        "Linux"
      ]
    },
    // {
    //   title: "Programming Languages",
    //   icon: <Code className="w-6 h-6" />,
    //   skills: [
    //     "JavaScript",
    //     "TypeScript",
    //     "Python",
    //     "Java",
    //     "Dart",
    //     "Go"
    //   ]
    // }
  ];

  const tools = [
    "VS Code", "Postman", "Figma", "Notion", "Slack", "Jira", "GitHub", "GitLab",
    "NPM", "Yarn", "Webpack", "Vite", "ESLint", "Prettier", "Jest", "Cypress"
  ];

  return (
    <section id="skills" className="py-20 subtle-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I specialize in
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <Card key={index} className="minimal-card hover:shadow-card-hover transition-smooth">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-primary">
                  {category.icon}
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="minimal-card">
          <CardHeader>
            <CardTitle className="text-center text-primary">Tools & Technologies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3 justify-center">
              {tools.map((tool, index) => (
                <Badge key={index} variant="secondary" className="hover:scale-105 transition-smooth">
                  {tool}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;