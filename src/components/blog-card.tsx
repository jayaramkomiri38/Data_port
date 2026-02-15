import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: ImagePlaceholder;
};

type BlogCardProps = {
  post: BlogPost;
};

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <Card className="group flex transform flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
      <Link href={`/blog/${post.slug}`} className="block">
        <CardHeader className="p-0">
          <Image
            src={post.image.imageUrl}
            alt={post.title}
            width={600}
            height={400}
            className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={post.image.imageHint}
          />
        </CardHeader>
      </Link>
      <CardContent className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span>&bull;</span>
          <span>{post.author}</span>
        </div>
        <CardTitle className="mb-2 font-headline text-xl">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </CardTitle>
        <CardDescription className="flex-grow">{post.excerpt}</CardDescription>
        <div className="mt-4">
          <Link href={`/blog/${post.slug}`} className="inline-flex items-center font-semibold text-primary">
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
