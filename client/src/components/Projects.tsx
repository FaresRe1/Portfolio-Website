import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import project1 from "@assets/stock_images/VirtualVitality.png";
import project2 from "@assets/stock_images/MDRVisual.png";
import project3 from "@assets/stock_images/OTLogo.png";
import project4 from "@assets/stock_images/TinoSport.png";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  url: string;
}

export function Projects() {
  const projects: Project[] = [
    {
      id: 1,
      title: "Virtual Vitality – AI Medical Diagnostic System",
      description:
        "• Python-based AI system providing accessible medical insights for developing regions\n• Final-year dissertation project at Brunel University\n• Analyzes user-inputted symptoms to suggest likely diagnoses with clear explanations\n• Designed to improve healthcare understanding in underserved areas with limited medical access",
      image: project1,
      tech: ["Python", "AI/ML", "Healthcare", "Data Analysis"],
      url: "#",
    },
    {
      id: 2,
      title: "Orange Trust Medical Database Application",
      description:
        "• Digital medical record system for international healthcare missions\n• Stores and manages patient histories for doctors and volunteers in rural African villages\n• Enables secure, centralized access to patient data in offline/low-connectivity environments\n• Improves continuity of care and data sharing between charities and local healthcare teams",
      image: project2,
      tech: ["Database Design", "Security", "Offline-First", "Healthcare"],
      url: "#",
    },
    {
      id: 3,
      title: "Orange Trust Website",
      description:
        "• Full-featured, responsive website to strengthen charity's online presence\n• Developed with HTML, CSS, and JavaScript focusing on simplicity and performance\n• Includes event updates, donation integrations, and project showcases\n• Improved visibility and engagement while enabling easy updates for non-technical staff",
      image: project3,
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      url: "https://www.orangetrust.co.uk/",
    },
    {
      id: 4,
      title: "Tino Sport Website",
      description:
        "• Clean, modern website for startup clothing brand to showcase products and drive sales\n• Designed and built with HTML, CSS, and JavaScript with responsive layouts\n• Focused on fast performance, intuitive navigation, and clear brand presentation\n• Delivered ahead of schedule, exceeding client expectations on design and functionality",
      image: project4,
      tech: ["HTML", "CSS", "JavaScript", "E-commerce", "UI/UX"],
      url: "https://www.tinosport.co.uk/",
    },
  ];

  return (
    <section id="projects" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5">
            <span className="text-sm font-medium text-primary">Portfolio</span>
          </div>
          <h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Featured Projects
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A selection of my recent work. Each project represents a unique challenge
            and solution.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-card-border transition-all hover:-translate-y-2 hover:shadow-xl"
              data-testid={`card-project-${project.id}`}
            >
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  data-testid={`img-project-${project.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <h3 className="text-2xl font-bold">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mb-4 text-muted-foreground whitespace-pre-line">
                  {project.description}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs"
                      data-testid={`badge-tech-${tech.toLowerCase()}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                {project.url !== "#" && (
                  <Button
                    variant="ghost"
                    className="group/btn -ml-4 hover-elevate"
                    asChild
                    data-testid={`button-visit-${project.id}`}
                  >
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      View Project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}