import BlogCard from '@/components/blog-card';
import { blogPosts } from '@/lib/data';

export const metadata = {
  title: "Blog | DataViz Folio",
  description: "Thoughts and articles on data engineering, technology, and career development.",
};

const BlogPage = () => {
  return (
    <div className="bg-background">
      <section>
        <div className="container mx-auto">
          <div className="mb-12 pt-12 text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
              From the Blog
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              My thoughts on data engineering, technology, and more.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
