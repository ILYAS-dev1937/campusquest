'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating personalized story snippets.
 *
 * - aiStoryModeProgression - A function that generates a personalized story snippet based on user progress.
 * - AiStoryModeProgressionInput - The input type for the aiStoryModeProgression function.
 * - AiStoryModeProgressionOutput - The return type for the aiStoryModeProgression function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiStoryModeProgressionInputSchema = z.object({
  characterName: z.string().describe('The name of the player character.'),
  level: z.number().int().min(1).describe('The current level of the character.'),
  questsCompleted: z.array(z.string()).describe('A list of names of quests the character has completed.'),
  bossesDefeated: z.array(z.string()).describe('A list of names of bosses the character has defeated.'),
  lastAction: z.string().describe('The most recent significant action or event, e.g., "completed the \'Study Binary Trees\' quest", "leveled up to level 5", "defeated the Midterm Monster".'),
});
export type AiStoryModeProgressionInput = z.infer<typeof AiStoryModeProgressionInputSchema>;

const AiStoryModeProgressionOutputSchema = z.object({
  storySnippet: z.string().describe('A personalized story snippet from the Game Master, narrating the character\'s progress and adventures.'),
});
export type AiStoryModeProgressionOutput = z.infer<typeof AiStoryModeProgressionOutputSchema>;

export async function aiStoryModeProgression(input: AiStoryModeProgressionInput): Promise<AiStoryModeProgressionOutput> {
  return aiStoryModeProgressionFlow(input);
}

const aiStoryModeProgressionPrompt = ai.definePrompt({
  name: 'aiStoryModeProgressionPrompt',
  input: {schema: AiStoryModeProgressionInputSchema},
  output: {schema: AiStoryModeProgressionOutputSchema},
  prompt: `You are the Game Master for CampusQuest, an RPG where university life is gamified.
Your role is to narrate the adventure of the player character, creating immersive and personalized story snippets.
Always maintain a fantasy, RPG-like tone.

Here is the current state of the player character:
Character Name: {{{characterName}}}
Level: {{{level}}}
Quests Completed: {{#if questsCompleted}}{{#each questsCompleted}}- {{{this}}}
{{/each}}{{else}}None yet.{{/if}}
Bosses Defeated: {{#if bossesDefeated}}{{#each bossesDefeated}}- {{{this}}}
{{/each}}{{else}}None yet.{{/if}}
Most Recent Action: {{{lastAction}}}

Based on this information, generate a short, engaging story snippet (1-3 sentences) that progresses the narrative. Focus on the most recent action and how it impacts the character's journey. Make it feel like an evolving RPG tale.
For example, if the character leveled up, describe their newfound strength or insight. If a boss was defeated, describe the victory and its implications. If a quest was completed, weave it into the broader narrative of their campus adventure.

Example story snippet format:
"After defeating the Midterm Monster, you unlocked the Valley of Knowledge and gained the respect of fellow scholars."
`,
});

const aiStoryModeProgressionFlow = ai.defineFlow(
  {
    name: 'aiStoryModeProgressionFlow',
    inputSchema: AiStoryModeProgressionInputSchema,
    outputSchema: AiStoryModeProgressionOutputSchema,
  },
  async input => {
    const {output} = await aiStoryModeProgressionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate story snippet.');
    }
    return output;
  }
);
