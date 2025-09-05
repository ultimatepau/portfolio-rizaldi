import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, MessageSquare } from "lucide-react";
import { useState } from "react";
import axios from 'axios';
import { useToast } from "@/hooks/use-toast";
const initialState = {
  name: '', email: '', subject: '', message: ''
};

const Contact = () => {
  const [state, setState] = useState(initialState);
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "mrizaldi2@gmail.com",
      href: "mailto:mrizaldi2@gmail.com"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+62 855-8332-124",
      href: "https://wa.me/628558332124"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: "Bandung City, Indonesia",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      href: "https://github.com/ultimatepau",
      username: "@ultimatepau"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mrizaldi/",
      username: "Muhammad Rizaldi"
    }
  ];
  const { toast } = useToast();
  const handleSubmit = (e) => {
    e.preventDefault();
    axios({ url: 'https://zaldi.my.id/log_email_porto/index.php', data: state, method: 'POST' }).then(() => {
      toast({ title: 'Success', description: 'Your message successfully sent.' });
      setState(initialState);
    });
  }
  
  const handleChange = (e) => setState((s) => ({ ...s, [e.target.name]: e.target.value }))

  return (
    <section id="contact" className="py-20 subtle-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Get In Touch</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss your project ideas or just say hello!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="minimal-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Send a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input 
                      id="name"
                      name="name"
                      placeholder="Your name" 
                      className="bg-secondary/50 border-border"
                      value={state.name}
                      onChange={handleChange} required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input 
                      name="email"
                      id="email" 
                      type="email"  required
                      placeholder="your.email@example.com" 
                      className="bg-secondary/50 border-border" onChange={handleChange}
                      value={state.email}
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <Input 
                  name="subject" required
                    id="subject" 
                    placeholder="Project inquiry, collaboration, etc." 
                    className="bg-secondary/50 border-border" onChange={handleChange}
                    value={state.subject}
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea 
                    name="message" onChange={handleChange}
                    id="message"  required
                    placeholder="Tell me about your project or just say hi!" 
                    rows={6}
                    className="bg-secondary/50 border-border resize-none"
                    value={state.message}
                  />
                </div>
                
                <Button type="submit" className="w-full hover:scale-105 transition-smooth">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="minimal-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a 
                      key={index}
                      href={info.href}
                      target={info.href.includes('https') ? "_blank" : undefined}
                      className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-smooth group"
                    >
                      <div className="text-primary group-hover:scale-110 transition-smooth">
                        {info.icon}
                      </div>
                      <div>
                        <p className="font-medium">{info.label}</p>
                        <p className="text-muted-foreground">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="minimal-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Social Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socialLinks.map((social, index) => (
                    <a 
                      key={index}
                      href={social.href}
                      target="_blank"
                      className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-smooth group"
                    >
                      <div className="text-primary group-hover:scale-110 transition-smooth">
                        {social.icon}
                      </div>
                      <div>
                        <p className="font-medium">{social.label}</p>
                        <p className="text-muted-foreground">{social.username}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* <div className="text-center p-6 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-muted-foreground mb-2">
                Available for freelance projects and collaborations
              </p>
              <p className="text-primary font-medium">
                Let's build something amazing together!
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;