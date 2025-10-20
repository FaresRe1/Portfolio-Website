import { Button } from "@/components/ui/button";
import { ArrowRight, Code2 } from "lucide-react";

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Code2 className="h-5 w-5 text-primary" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            Software Engineer | AI Developer | Web Developer
          </span>
        </div>
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          Fares Remmouche
        </h1>
        <p className="mb-4 max-w-2xl text-xl text-muted-foreground sm:text-2xl md:text-3xl">
          I’m passionate about technology, robotics, and creating tools that make a real difference.
        </p>
        <p className="mb-12 max-w-2xl text-lg text-muted-foreground">
          From developing AI-driven medical systems to teaching young minds to code, I love using innovation to solve problems and make technology more accessible for everyone.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            onClick={scrollToProjects}
            size="lg"
            className="group"
            data-testid="button-view-projects"
          >
            View My Work
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="button-get-in-touch"
          >
            Get in Touch
          </Button>
        </div>
      </div>
    </section>
  );
}
