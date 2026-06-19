export const calculateXpForLevel = (level: number) => level * 250;

export const characterStats = [
  { key: 'academicPower', label: 'Academic Power', color: 'bg-blue-500' },
  { key: 'knowledge', label: 'Knowledge', color: 'bg-emerald-500' },
  { key: 'social', label: 'Social', color: 'bg-pink-500' },
  { key: 'health', label: 'Health', color: 'bg-red-500' },
  { key: 'discipline', label: 'Discipline', color: 'bg-amber-500' },
];

export const mockUser = {
  name: "Alex Thorne",
  level: 5,
  xp: 450,
  stats: {
    academicPower: 65,
    knowledge: 80,
    social: 45,
    health: 55,
    discipline: 70
  },
  goals: ["Master Python", "Go to the gym 3x a week", "Join an AI club"],
  completedQuests: ["Library Grinder", "Early Bird", "Code Warrior"],
  bossesDefeated: ["Registration Hydra"]
};