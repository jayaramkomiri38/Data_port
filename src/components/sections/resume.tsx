import { Briefcase, GraduationCap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { resume } from '@/lib/data';

const Resume = () => {
  return (
    <section id="resume">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-primary">My Resume</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A summary of my professional journey and academic background.
          </p>
        </div>
        <Tabs defaultValue="experience" className="w-full">
          <TabsList className="mx-auto mb-8 grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="experience">
              <Briefcase className="mr-2 h-4 w-4" />
              Experience
            </TabsTrigger>
            <TabsTrigger value="education">
              <GraduationCap className="mr-2 h-4 w-4" />
              Education
            </TabsTrigger>
          </TabsList>
          <TabsContent value="experience">
            <div className="grid gap-8 lg:grid-cols-2">
              {resume.experience.map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-headline text-lg">{item.role}</CardTitle>
                      <p className="text-sm text-muted-foreground">{item.period}</p>
                    </div>
                    <CardDescription>{item.company}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="education">
            <div className="grid gap-8 lg:grid-cols-2">
              {resume.education.map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-headline text-lg">{item.degree}</CardTitle>
                      <p className="text-sm text-muted-foreground">{item.period}</p>
                    </div>
                    <CardDescription>{item.institution}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Resume;
