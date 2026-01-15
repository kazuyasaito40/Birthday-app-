// Birthstone data by month
export const birthstones: Record<number, { name: string; color: string; description: string }> = {
  1: { name: 'Garnet', color: '#8B0000', description: 'Symbolizes protection and strength' },
  2: { name: 'Amethyst', color: '#9966CC', description: 'Represents peace and courage' },
  3: { name: 'Aquamarine', color: '#7FFFD4', description: 'Brings clarity and calmness' },
  4: { name: 'Diamond', color: '#B9F2FF', description: 'Symbol of eternal love and strength' },
  5: { name: 'Emerald', color: '#50C878', description: 'Represents growth and renewal' },
  6: { name: 'Pearl', color: '#F8F6F0', description: 'Symbolizes purity and wisdom' },
  7: { name: 'Ruby', color: '#E0115F', description: 'Represents passion and vitality' },
  8: { name: 'Peridot', color: '#E6E200', description: 'Brings good fortune and protection' },
  9: { name: 'Sapphire', color: '#0F52BA', description: 'Symbolizes wisdom and nobility' },
  10: { name: 'Opal', color: '#A8C3BC', description: 'Represents creativity and inspiration' },
  11: { name: 'Topaz', color: '#FFC87C', description: 'Brings strength and healing' },
  12: { name: 'Turquoise', color: '#40E0D0', description: 'Symbolizes protection and friendship' },
};

export function getBirthstone(month: number) {
  return birthstones[month] || birthstones[1];
}
