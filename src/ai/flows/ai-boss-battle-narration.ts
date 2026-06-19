'use server';
/**
 * @fileOverview A Genkit flow for generating dynamic and personalized narration during boss battles.
 *
 * - aiBossBattleNarration - A function that generates boss battle narration.
 * - BossBattleNarrationInput - The input type for the aiBossBattleNarration function.
 * - BossBattleNarrationOutput - The return type for the aiBossBattleNarration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CharacterStatsSchema = z.object({
  AcademicPower: z.number().describe('The character\'s academic power stat.'),
  Knowledge: z.number().describe('The character\'s knowledge stat.'),
  Social: z.number().describe('The character\'s social stat.'),
  Health: z.number().describe('The character\'s health stat.'),
  Discipline: z.number().describe('The character\'s discipline stat.'),
});

const BossBattleNarrationInputSchema = z.object({
  characterName: z.string().describe("The player's character name."),
  characterStats: CharacterStatsSchema.describe("The player's character stats."),
  bossName: z.string().describe('The name of the boss.'),
  bossHP: z.number().describe('The current hit points of the boss.'),
  bossMaxHP: z.number().describe('The maximum hit points of the boss.'),
  playerAttackName: z.string().describe("The name of the player's attack or action."),
  playerDamageDealt: z.number().describe('The damage dealt by the player to the boss.'),
  bossAttackName: z.string().describe("The name of the boss's attack or action."),
  bossDamageDealt: z.number().describe('The damage dealt by the boss to the player.'),
  isVictory: z.boolean().describe('True if the battle is won.'),
  isDefeat: z.boolean().describe('True if the battle is lost.'),
  storyContext: z.string().describe('A brief summary of the current story context or recent events leading to this battle.'),
});
export type BossBattleNarrationInput = z.infer<typeof BossBattleNarrationInputSchema>;

const BossBattleNarrationOutputSchema = z.object({
  battleDescription: z.string().describe('A vivid description of the current battle scene and the boss\'s state. This should set the tone.'),
  playerActionNarration: z.string().describe('Narration describing the player\'s action and its effect on the boss, including the damage dealt. Should incorporate character stats if relevant.'),
  bossActionNarration: z.string().describe('Narration describing the boss\'s action and its effect on the player, including the damage dealt. Should reflect the boss\'s nature and the academic-fantasy blend.'),
  outcomeNarration: z.string().describe('Narration for the battle\'s outcome (victory or defeat). This field should only be present if `isVictory` or `isDefeat` is true, otherwise it should be an empty string.'),
  nextActionPrompt: z.string().describe('A short, engaging prompt or thought for the player\'s next move or reflection. This field should only be present if the battle is ongoing, otherwise it should be an empty string.'),
});
export type BossBattleNarrationOutput = z.infer<typeof BossBattleNarrationOutputSchema>;

export async function aiBossBattleNarration(input: BossBattleNarrationInput): Promise<BossBattleNarrationOutput> {
  return bossBattleNarrationFlow(input);
}

const bossBattleNarrationPrompt = ai.definePrompt({
  name: 'bossBattleNarrationPrompt',
  input: {schema: BossBattleNarrationInputSchema},
  output: {schema: BossBattleNarrationOutputSchema},
  prompt: `You are an experienced Game Master for a fantasy RPG called CampusQuest. Your role is to generate dynamic and engaging narration for boss battles.
The game world combines university life with fantasy elements. Use rich, descriptive language.

The player's character is named {{{characterName}}} with the following stats:
Academic Power: {{{characterStats.AcademicPower}}}
Knowledge: {{{characterStats.Knowledge}}}
Social: {{{characterStats.Social}}}
Health: {{{characterStats.Health}}}
Discipline: {{{characterStats.Discipline}}}

This battle occurs within the context of: {{{storyContext}}}

Currently, the formidable {{{bossName}}} stands before {{{characterName}}}.
Boss Current HP: {{{bossHP}}} / {{{bossMaxHP}}}

Last Turn's Actions:
Player Action: {{{characterName}}} used "{{{playerAttackName}}}", dealing {{{playerDamageDealt}}} damage to {{{bossName}}}.
Boss Action: {{{bossName}}} unleashed "{{{bossAttackName}}}", dealing {{{bossDamageDealt}}} damage to {{{characterName}}}.

Is Victory: {{{isVictory}}}
Is Defeat: {{{isDefeat}}}

Based on the current state of the battle and the actions described, generate narration for each of the following sections. Ensure the language is vivid, engaging, and fits the RPG theme, blending academic challenges with fantasy elements.

If 'isVictory' is true, provide a glorious victory narration for 'outcomeNarration', and empty strings for 'playerActionNarration', 'bossActionNarration', and 'nextActionPrompt'.
If 'isDefeat' is true, provide a somber defeat narration for 'outcomeNarration', and empty strings for 'playerActionNarration', 'bossActionNarration', and 'nextActionPrompt'.
If neither 'isVictory' nor 'isDefeat' is true (the battle is ongoing), provide narration for all fields as appropriate, and leave 'outcomeNarration' as an empty string.

--- Your Narration (JSON format):`
});

const bossBattleNarrationFlow = ai.defineFlow(
  {
    name: 'bossBattleNarrationFlow',
    inputSchema: BossBattleNarrationInputSchema,
    outputSchema: BossBattleNarrationOutputSchema,
  },
  async (input) => {
    const {output} = await bossBattleNarrationPrompt(input);
    return output!;
  }
);
