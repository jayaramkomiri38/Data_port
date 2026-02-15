'use server';
/**
 * @fileOverview A Genkit flow for reviewing the grammar and spelling of a blog post.
 *
 * - reviewBlogPostGrammar - A function that handles the grammar and spelling review process.
 * - BlogPostReviewInput - The input type for the reviewBlogPostGrammar function.
 * - BlogPostReviewOutput - The return type for the reviewBlogPostGrammar function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BlogPostReviewInputSchema = z.object({
  blogPostContent: z.string().describe('The content of the blog post to be reviewed for grammar and spelling.'),
});
export type BlogPostReviewInput = z.infer<typeof BlogPostReviewInputSchema>;

const BlogPostReviewOutputSchema = z.object({
  reviewSuggestions: z.string().describe('Detailed suggestions for grammar and spelling improvements.'),
});
export type BlogPostReviewOutput = z.infer<typeof BlogPostReviewOutputSchema>;

export async function reviewBlogPostGrammar(input: BlogPostReviewInput): Promise<BlogPostReviewOutput> {
  return reviewBlogPostGrammarFlow(input);
}

const reviewBlogPostGrammarPrompt = ai.definePrompt({
  name: 'reviewBlogPostGrammarPrompt',
  input: { schema: BlogPostReviewInputSchema },
  output: { schema: BlogPostReviewOutputSchema },
  prompt: `You are a professional editor specialized in reviewing technical content for grammar and spelling.

Review the following blog post content and provide detailed suggestions for grammar and spelling improvements. If there are no errors, simply state that the content is grammatically correct and well-spelled.

Blog Post Content:
---
{{{blogPostContent}}}
---

Please provide your review suggestions in a clear and concise manner.`,
});

const reviewBlogPostGrammarFlow = ai.defineFlow(
  {
    name: 'reviewBlogPostGrammarFlow',
    inputSchema: BlogPostReviewInputSchema,
    outputSchema: BlogPostReviewOutputSchema,
  },
  async (input) => {
    const { output } = await reviewBlogPostGrammarPrompt(input);
    return output!;
  }
);
