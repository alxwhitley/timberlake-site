import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.webp', { eager: true });
const descriptions: Record<string, string> = {
  'cabin-walk': 'A paved path leads between cabins under the pines.',
  'cabin-at-dusk': 'A Timberlake cabin beneath the trees at dusk.',
  'lake-pavilion': 'Trees reflected in the lake beside the pavilion and dock.',
  'group-gathering': 'A group gathered around tables in the meeting hall.',
  'dining-hall': 'The dining hall set with tables and chairs.',
  'bunk-room': 'Wooden bunk beds line the walls of a cabin.',
  'climbing-wall': 'A helmeted climber reaches for a hold on the rock wall.',
  'lake-canoes': 'Canoes on the lake beside the wooded shore.',
  'group-games': 'Campers playing a group game in the field.',
  'ropes-course': 'Ropes and suspended steps stretch between tall wooden poles.',
  'pool': 'Guests playing ball in the outdoor pool.',
  'gym': 'Basketball hoops at either end of the indoor court.',
  'arcade': 'Game tables and arcade cabinets in the recreation room.',
  'playground': 'Wooden playground towers beside a yellow slide.',
  'timber-treats': 'Candy shelves and a service counter in Timber Treats.',
  'cedar-hill': 'The covered entrance to Cedar Hill.',
  'retreat-center': 'A paved walk leading to the Retreat Center.',
  'tree-house': 'Two levels of wooden decking at the Tree House.',
  'speaker-cabins': 'A Speaker Cabin with a small covered porch.',
  'elliots-ridge': 'Cabins on Elliot’s Ridge set back beneath the trees.',
  'craft-barn': 'The red Craft Barn with a porch and wooden ramp.',
};

const photos = new Map(Object.entries(files).map(([path, asset]) => [
  path.split('/').pop()!.replace(/\.webp$/, ''), asset.default,
]));

export function campusPhoto(key: string) {
  const image = photos.get(key);
  const alt = descriptions[key];
  if (!image || !alt) throw new Error(`Missing campus photo or description: ${key}`);
  return { src: image.src, width: image.width, height: image.height, alt };
}
