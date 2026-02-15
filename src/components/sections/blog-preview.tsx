import { Button } from '@/components/ui/button';
import { blogPosts } from '@/lib/data';
import Link from 'next/link';
import BlogCard from '../blog-card';
import { ArrowRight } from 'lucide-react';

const BlogPreview = () => {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="bg-background">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-primary">From the Blog</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My thoughts on data engineering, technology, and more.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/blog">
              View All Posts <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
