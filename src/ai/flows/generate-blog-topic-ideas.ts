'use server';
/**
 * @fileOverview A Genkit flow for generating blog post topic ideas for a data engineer.
 *
 * - generateBlogTopicIdeas - A function that handles the generation of blog post topics.
 * - GenerateBlogTopicIdeasInput - The input type for the generateBlogTopicIdeas function.
 * - GenerateBlogTopicIdeasOutput - The return type for the generateBlogTopicIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogTopicIdeasInputSchema = z.object({
  interests: z
    .string()
    .describe(
      'The data engineer\'s interests, e.g., "cloud data warehousing, real-time analytics, Apache Spark.", provide as a comma separated string.'
    ),
  expertise: z
    .string()
    .describe(
      'The data engineer\'s expertise, e.g., "AWS Glue, Databricks, Python, SQL.", provide as a comma separated string.'
    ),
  count: z
    .number()
    .int()
    .min(1)
    .max(10)
    .default(5)
    .optional()
    .describe('The number of blog post topic ideas to generate (default: 5, max: 10).'),
});
export type GenerateBlogTopicIdeasInput = z.infer<
  typeof GenerateBlogTopicIdeasInputSchema
>;

const GenerateBlogTopicIdeasOutputSchema = z.object({
  topics: z
    .array(z.string())
    .describe('A list of unique and engaging blog post topic ideas.'),
});
export type GenerateBlogTopicIdeasOutput = z.infer<
  typeof GenerateBlogTopicIdeasOutputSchema
>;

export async function generateBlogTopicIdeas(
  input: GenerateBlogTopicIdeasInput
): Promise<GenerateBlogTopicIdeasOutput> {
  return generateBlogTopicIdeasFlow(input);
}

const generateBlogTopicIdeasPrompt = ai.definePrompt({
  name: 'generateBlogTopicIdeasPrompt',
  input: {schema: GenerateBlogTopicIdeasInputSchema},
  output: {schema: GenerateBlogTopicIdeasOutputSchema},
  prompt: `You are a creative assistant specializing in data engineering. Your task is to generate blog post topic ideas for a data engineer.
The topics should be relevant to their interests and expertise.

Interests: {{{interests}}}
Expertise: {{{expertise}}}

Generate {{count}} unique and engaging blog post topics. Each topic should be concise and compelling. The topics should be returned as a JSON array of strings.`,
});

const generateBlogTopicIdeasFlow = ai.defineFlow(
  {
    name: 'generateBlogTopicIdeasFlow',
    inputSchema: GenerateBlogTopicIdeasInputSchema,
    outputSchema: GenerateBlogTopicIdeasOutputSchema,
  },
  async input => {
    const {output} = await generateBlogTopicIdeasPrompt(input);
    if (!output) {
      throw new Error('Failed to generate blog post topic ideas.');
    }
    return output;
  }
);
