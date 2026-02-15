import { skills } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  return (
    <section id="skills" className="bg-secondary/50">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-primary">Core Technologies</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Technologies I use to build modern data solutions.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <Badge key={skill.name} variant="default" className="px-6 py-3 text-lg font-medium">
              {skill.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
