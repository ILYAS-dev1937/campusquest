'use server';
/**
 * @fileOverview A Genkit flow for generating personalized quests for the CampusQuest application.
 *
 * - generateAiQuests - A function that handles the AI quest generation process.
 * - AiQuestGenerationInput - The input type for the generateAiQuests function.
 * - AiQuestGenerationOutput - The return type for the generateAiQuests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuestTypeSchema = z.enum(['Daily', 'Weekly', 'Challenge']);

const AiQuestGenerationInputSchema = z.object({
  goals: z
    .array(z.string())
    .describe('A list of the user\'s current academic, social, health, or career goals.'),
  characterStats: z
    .object({
      academicPower: z.number().describe('Current Academic Power stat.'),
      knowledge: z.number().describe('Current Knowledge stat.'),
      social: z.number().describe('Current Social stat.'),
      health: z.number().describe('Current Health stat.'),
      discipline: z.number().describe('Current Discipline stat.'),
    })
    .describe('The current stats of the user\'s character.'),
  questType: QuestTypeSchema.describe('The type of quests to generate (Daily, Weekly, or Challenge).'),
  completedQuestTitles: z
    .array(z.string())
    .describe('A list of titles of recently completed quests to avoid generating similar or duplicate quests.')
    .optional(),
  numberOfQuests: z
    .number()
    .int()
    .min(1)
    .max(5)
    .default(3)
    .describe('The number of quests to generate.'),
});
export type AiQuestGenerationInput = z.infer<typeof AiQuestGenerationInputSchema>;

const QuestRewardStatsSchema = z
  .object({
    academicPower: z.number().int().min(0).optional(),
    knowledge: z.number().int().min(0).optional(),
    social: z.number().int().min(0).optional(),
    health: z.number().int().min(0).optional(),
    discipline: z.number().int().min(0).optional(),
  })
  .describe('Increases in character stats upon quest completion. Values should be positive integers.');

const QuestSchema = z.object({
  title: z.string().describe('A concise and engaging title for the quest (e.g., "Master Binary Trees").'),
  description: z
    .string()
    .describe('A detailed description of the quest, including specific actions to complete (e.g., "Study Binary Trees for 30 minutes and complete 5 practice problems.").'),
  type: QuestTypeSchema.describe('The type of quest (Daily, Weekly, or Challenge).'),
  rewardXp: z.number().int().min(1).describe('The experience points awarded for completing the quest. Must be a positive integer.'),
  rewardStats: QuestRewardStatsSchema.describe('Increases in character stats upon quest completion. Provide only relevant stat increases.'),
});

const AiQuestGenerationOutputSchema = z
  .array(QuestSchema)
  .describe('An array of personalized quests generated based on the user\'s goals and character progression.');
export type AiQuestGenerationOutput = z.infer<typeof AiQuestGenerationOutputSchema>;

export async function generateAiQuests(
  input: AiQuestGenerationInput
): Promise<AiQuestGenerationOutput> {
  return aiQuestGenerationFlow(input);
}

const aiQuestGenerationPrompt = ai.definePrompt({
  name: 'aiQuestGenerationPrompt',
  input: {schema: AiQuestGenerationInputSchema},
  output: {schema: AiQuestGenerationOutputSchema},
  prompt: `You are the ultimate Game Master for CampusQuest, an RPG that gamifies university life.
Your task is to generate personalized quests for a student based on their current goals, character stats, and the desired quest type.

Here's the student's current information:
Goals: {{{goals}}}
Character Stats: Academic Power: {{{characterStats.academicPower}}}, Knowledge: {{{characterStats.knowledge}}}, Social: {{{characterStats.social}}}, Health: {{{characterStats.health}}}, Discipline: {{{characterStats.discipline}}}
Completed Quest Titles: {{{completedQuestTitles}}}

Generate exactly {{{numberOfQuests}}} {{questType}} quests.

**Quest Generation Rules:**
1.  Each quest must be highly personalized to one of the student's goals. Prioritize goals that align with their lower character stats to encourage balanced development, unless a specific goal is very prominent.
2.  The description must be clear, actionable, and specific. It should outline exactly what the student needs to do to complete the quest.
3.  Ensure variety in the generated quests, avoiding any quests similar to those in 'Completed Quest Titles'.
4.  Reward XP and stat increases should be appropriate for the difficulty and type of quest. Daily quests should have smaller rewards, Weekly quests moderate, and Challenge quests significant rewards.
5.  Stat rewards should directly relate to the nature of the quest. For example, a study quest should reward Knowledge, while a physical activity quest should reward Health.`,
});

const aiQuestGenerationFlow = ai.defineFlow(
  {
    name: 'aiQuestGenerationFlow',
    inputSchema: AiQuestGenerationInputSchema,
    outputSchema: AiQuestGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await aiQuestGenerationPrompt(input);
    if (!output) {
      throw new Error('Quest generation failed to produce output.');
    }
    return output;
  }
);
