import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { projects } from '@/lib/data';

const Projects = () => {
  return (
    <section id="projects" className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-primary">My Projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of my work in data engineering.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="flex transform flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="p-0">
                 <Image
                  src={project.image.imageUrl}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full object-cover"
                  data-ai-hint={project.image.imageHint}
                />
              </CardHeader>
              <div className="flex flex-1 flex-col p-6">
                <CardTitle className="mb-2 font-headline text-xl">{project.title}</CardTitle>
                <CardDescription className="flex-grow">{project.description}</CardDescription>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <Badge key={i} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="outline" className="w-full">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> View on GitHub
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
