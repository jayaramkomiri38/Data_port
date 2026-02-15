import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Resume from '@/components/sections/resume';
import Skills from '@/components/sections/skills';
import BlogPreview from '@/components/sections/blog-preview';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Resume />
      <Skills />
      <BlogPreview />
      <Contact />
    </>
  );
}
