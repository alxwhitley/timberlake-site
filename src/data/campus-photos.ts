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
  // Erin’s categorized set, Dec 2026 (see assets.md)
  'cabins-path': "A paved path winds past a row of cabins under tall pines.",
  'cabins-porch': "A brown cabin with a covered porch, shaded by trees.",
  'retreat-exterior': "The Retreat Center and its paved walks under a blue sky.",
  'retreat-bunks-sink': "New metal bunk beds and a sink counter inside the Retreat Center.",
  'retreat-bunks-bench': "A Retreat Center bunk room with new metal bunk beds around a wooden bench.",
  'retreat-bunks-aisle': "Rows of new metal bunk beds with made mattresses in the Retreat Center.",
  'retreat-meeting': "The Retreat Center meeting room set with rows of chairs facing a brick fireplace.",
  'tree-house-lights': "The two-level Tree House with string lights along its decks.",
  'tree-house-deck': "Wooden deck chairs arranged in a circle on the Tree House deck.",
  'tree-house-chairs': "The Tree House and its decks seen through the pines.",
  'ridge-cabins': "Two cabins with front porches on Elliot’s Ridge.",
  'ridge-swings': "Covered bench swings and boulders near the cabins on Elliot’s Ridge.",
  'ridge-room': "A room on Elliot’s Ridge with two queen beds.",
  'speaker-exterior': "A Speaker Cabin with a covered porch and green metal roof.",
  'speaker-room': "A Speaker Cabin room with two queen beds and wood walls.",
  'dining-exterior': "The brick Dining Hall with its long covered porch.",
  'dining-evening': "The Dining Hall on its hill under an evening sky.",
  'dining-porch': "Rocking chairs lined up on the Dining Hall porch.",
  'cedar-exterior': "Cedar Hill and its covered entrance.",
  'cedar-meeting': "The large carpeted meeting room at Cedar Hill.",
  'cedar-room': "A Cedar Hill room with two queen beds.",
  'cedar-lounge': "A sitting area with leather couches at Cedar Hill.",
  'office-exterior': "The red camp office building with a covered porch.",
  'office-room': "An open meeting room with a low stage and a wooden cross.",
  'office-lounge': "A wood-paneled lounge with couches in the camp office.",
  'craft-exterior': "The red Craft Barn with its wooden ramp.",
  'craft-inside': "Long tables and chairs inside the Craft Barn.",
  'gym-court': "The indoor basketball court in the gym.",
  'game-room-tables': "Pool and table tennis tables below large Timberlake lettering.",
  'game-room-arcade': "Arcade machines, couches and a giant checkers board in the game room.",
  'fire-pit-ring': "A stone fire pit ringed by boulders among the pines.",
  'fire-pit-benches': "A fire pit with block seating in a shaded clearing.",
  'lake-dock': "A covered dock on the lake on a clear day.",
  'lake-pavilion-fall': "Fall trees and the lake pavilion reflected in still water.",
  'lake-sky': "Clouds reflected across the lake.",
  'lake-boats': "Campers in life jackets paddling canoes and kayaks.",
  'lake-canoe-shore': "Campers getting canoes ready at the water’s edge.",
  'lake-canoe-pairs': "Several canoes of campers out on the lake.",
  'ropes-net': "A helmeted camper crosses a rope net high in the trees.",
  'ropes-beam': 'A helmeted camper walks a high beam while a staff member watches from the platform.',
  'ropes-elements': "Hanging barrels, steps and cables strung between tall poles.",
  'ropes-tower-stairs': "The wooden stair tower at the start of the ropes course.",
  'tower-climbers': "Climbers in helmets scale the wooden climbing wall.",
  'tower-group': "A group gathered at the foot of the climbing tower.",
  'zip-rider': "A camper in an orange helmet rides the zip line with one arm out.",
  'zip-rider-smile': "A smiling camper rides the zip line above the trail.",
  'zip-tower-pines': "The wooden tower rising among the pines.",
  'zip-tower-evening': "The wooden tower lit by evening sun.",
  'zip-tower-tall': "Looking up at the wooden tower against a blue sky.",
  'playground-dome': "A climbing dome beside the wooden playground towers.",
  'playground-slide': "Wooden playground towers joined to a yellow slide.",
  'playground-field': "A wide green field with the playground and pavilions beyond.",
  'arrival-gate': "The gravel drive and wooden gate at the entrance into camp.",
  'arrival-sign': "The Timberlake Christian Retreat sign at the highway.",
  'arrival-sign-wide': "The Timberlake highway sign with bare winter trees behind it.",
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
