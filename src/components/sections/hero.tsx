import Image from 'next/image';
import Link from 'next/link';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  return (
    <section id="home" className="flex min-h-[calc(100vh-4rem)] items-center bg-background">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="order-1 flex justify-center md:order-1">
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-20 blur-2xl"></div>
            <Image
              src={personalInfo.image.imageUrl}
              alt={personalInfo.name}
              width={400}
              height={400}
              priority
              className="relative z-10 rounded-full border-4 border-background object-cover shadow-lg"
              data-ai-hint={personalInfo.image.imageHint}
            />
          </div>
        </div>
        <div className="order-2 flex flex-col items-center text-center md:order-2 md:items-start md:text-left">
          <Badge variant="secondary" className="mb-4 text-sm font-medium">Available for Hire</Badge>
          <h1 className="mb-2 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {personalInfo.name}
          </h1>
          <h2 className="mb-6 font-headline text-2xl font-medium tracking-tight text-primary md:text-3xl">
            {personalInfo.title}
          </h2>
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
            {personalInfo.summary}
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <Button asChild size="lg">
              <Link href={personalInfo.resumeUrl} target="_blank">
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">
                <Mail className="mr-2 h-5 w-5" />
                Contact Me
              </Link>
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-2 md:justify-start">
             <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6" />
                </a>
              </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
