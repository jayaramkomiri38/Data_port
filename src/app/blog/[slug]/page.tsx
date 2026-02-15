import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Jasmine Kaur`,
    description: post.excerpt,
  };
}

const BlogPostPage = ({ params }: Props) => {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <header className="relative h-96">
        <Image
          src={post.image.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
          priority
          data-ai-hint={post.image.imageHint}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <div className="container mx-auto max-w-4xl px-4">
            <Badge variant="secondary" className="mb-4">Blog Post</Badge>
            <h1 className="mb-4 text-4xl font-bold !font-headline leading-tight md:text-5xl">
              {post.title}
            </h1>
            <div className="text-lg text-gray-300">
              <span>By {post.author} on </span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-3xl px-4 py-12">
        <div
          className="prose prose-lg max-w-none dark:prose-invert prose-p:text-foreground/80 prose-headings:font-headline prose-headings:text-primary prose-a:text-accent prose-a:transition-colors hover:prose-a:text-primary"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </article>
  );
};

export default BlogPostPage;
