import { Mail, Github, Linkedin, ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Contact() {
  return (
    <section id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5">
            <span className="text-sm font-medium text-primary">Contact</span>
          </div>
          <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Let's Work Together
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            I'm always open to new opportunities and collaborations.
            Whether you have a project in mind or just want to connect,
            feel free to reach out.
          </p>
        </div>
        
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <Card className="overflow-hidden border-card-border">
            <div className="p-8 text-center">
              <Mail className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-lg font-semibold">Email</h3>
              <a
                href="mailto:your.email@example.com"
                className="text-lg font-medium text-primary transition-colors hover:text-primary/80"
                data-testid="link-email"
              >
                faresremmouche4@gmail.com
              </a>
            </div>
          </Card>

          <Card className="overflow-hidden border-card-border">
            <div className="p-8 text-center">
              <Phone className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h3 className="mb-2 text-lg font-semibold">Phone</h3>
              <a
                href="tel:+1234567890"
                className="text-lg font-medium text-primary transition-colors hover:text-primary/80"
                data-testid="link-phone"
              >
                +44 7925787622
              </a>
            </div>
          </Card>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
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
      </div>
    </section>
  );
}
