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
  // Dutton Film + Photo set, Nov 2026 (see content-inbox/dutton-photos-2026-11-catalog.md)
  'field-trip-group': 'A class of students in helmets and harnesses gathered in the woods at the adventure course.',
  'tower-harnesses': 'Three smiling students in red helmets and harnesses in front of the climbing tower.',
  'canoes-red': 'Two campers paddle a red canoe on the lake with the wooded shore behind.',
  'canoes-lifejackets': 'Campers in life jackets paddle red canoes away from the lake dock.',
  'adventure-course': 'A climber crosses a high-ropes beam between poles against a blue sky.',
  'gym-game': 'Guests playing basketball on the indoor gym court.',
  'field-games': 'Campers running after the ball during a game on the open field.',
  'dining-hall-full': 'Guests at full tables in the dining hall as staff move between them.',
  'dining-hall-supper': 'A large group seated at long tables in the dining hall.',
  'cabins-row': 'Three wooden cabins with front porches in a row beneath the trees.',
  'bunk-room-large': 'Rows of wooden bunk beds along both walls of a cabin room.',
  // Pitstop Creative social Drive, Dec 2026 (see content-inbox/pitstop-drive-2026-12-catalog.md)
  'cabin-porch-gathering': 'Guests relax in camp chairs outside a cabin beneath tall pines.',
  'field-trip-tower-stairs': 'Smiling students in helmets and harnesses on the stairs of the climbing tower.',
  'meeting-hall': 'A large meeting hall with a brick wall, wooden lectern and open floor.',
  'entrance-drive': 'The Timberlake sign beside the gravel entrance drive under the pines.',
  'canoes-green': 'Kids in life jackets paddle two green canoes on the lake.',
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

/** The imported file itself, for components that build responsive sizes. */
export function campusImage(key: string) {
  const image = photos.get(key);
  if (!image) throw new Error(`Missing campus photo: ${key}`);
  return image;
}
