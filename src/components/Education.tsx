import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Informatics Engineering",
      institution: "Widyatama University",
      location: "Bandung, Indonesia",
      period: "2023 - 2027 (Expected)",
      gpa: "In Progress",
      achievements: ["Active Student", "Continuing Education"],
      description: "Currently pursuing Bachelor's degree in Informatics Engineering while working as a professional software engineer."
    },
    {
      degree: "Vocational High School - Software Engineering",
      institution: "SMK Negeri 4 Bandung",
      location: "Bandung, Indonesia", 
      period: "2014 - 2017",
      gpa: "Graduated",
      achievements: ["Software Engineering Major", "Technical Skills Foundation"],
      description: "Specialized in Software Engineering with foundational knowledge in programming and software development."
    }
  ];

  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Education</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My academic journey in computer science and technology
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/30 hidden md:block"></div>
            
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block"></div>
                  
                  <Card className="md:ml-16 minimal-card hover:shadow-card-hover transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-primary mb-2">{edu.degree}</h3>
                          <div className="flex items-center gap-2 mb-2">
                            <GraduationCap className="w-5 h-5 text-primary" />
                            <p className="text-lg font-medium">{edu.institution}</p>
                          </div>
                          <p className="text-muted-foreground mb-2">{edu.location}</p>
                        </div>
                        
                        <div className="flex flex-col items-end text-right">
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            <Badge variant="outline">{edu.period}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">Status: {edu.gpa}</p>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {edu.description}
                      </p>
                      
                      {/* <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Award className="w-4 h-4 text-primary" />
                          <p className="font-medium">Achievements</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {edu.achievements.map((achievement, idx) => (
                            <Badge key={idx} variant="secondary">
                              {achievement}
                            </Badge>
                          ))}
                        </div>
                      </div> */}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;