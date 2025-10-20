import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  const skills = [
    "Python",
    "SQL / PostgreSQL",
    "Java",
    "Javascript",
    "AWS (Amazon Web Services)",
    "Rest APIs & JSON",
  ];

  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 inline-block rounded-full bg-primary/10 px-4 py-1.5">
          <span className="text-sm font-medium text-primary">About</span>
        </div>
        <h2 className="mb-8 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Building intelligent, impactful solutions
          <br />
          <span className="text-muted-foreground">one project at a time.</span>
        </h2>
        <div className="space-y-6 text-lg leading-relaxed">
          <p className="text-foreground">
           I’m a software engineer and AI developer who’s passionate about using technology to solve real-world problems. I love working across software, robotics, and AI, turning complex ideas into clear, functional, and user-friendly solutions.
          </p>
          <p className="text-muted-foreground">
            I’m skilled at breaking down technical challenges and explaining them in a way that makes sense to everyone, helping bridge the gap between people and technology. Whether developing medical systems for charities or creating web applications that improve operations, I focus on collaboration, understanding real needs, and building solutions that make a genuine difference.
          </p>
        </div>
        <div className="mt-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Technologies I Work With
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="px-4 py-1.5 text-sm"
                data-testid={`badge-skill-${skill.toLowerCase()}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <div className="mt-12 flex gap-4">
  <Button 
    variant="default" 
    size="lg" 
    data-testid="button-github"
    asChild
  >
    <a href="https://github.com/FaresRe1" target="_blank" rel="noopener noreferrer">
      <Github className="mr-2 h-5 w-5" />
      GitHub
    </a>
  </Button>
  
  <Button 
    variant="outline" 
    size="lg" 
    data-testid="button-linkedin"
    asChild
  >
    <a href="https://linkedin.com/in/fares-remmouche/" target="_blank" rel="noopener noreferrer">
      <Linkedin className="mr-2 h-5 w-5" />
      LinkedIn
    </a>
  </Button>
  
  <Button 
    variant="outline" 
    size="lg" 
    data-testid="button-email"
    asChild
  >
    <a href="mailto:faresremmouche4@gmail.com">
      <Mail className="mr-2 h-5 w-5" />
      Email Me
    </a>
  </Button>
</div>
      </div>
    </section>
  );
}
