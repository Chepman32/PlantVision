import type { Plant } from '@/store/types';

// Sample plant database based on SDD requirements
export const samplePlants: Plant[] = [
  {
    id: 'plant-001',
    commonName: 'Monstera Deliciosa',
    latinName: 'Monstera deliciosa',
    family: 'Araceae',
    tags: ['indoor', 'tropical', 'climber'],
    light: 'bright',
    water: 'moderate',
    soil: 'loamy',
    toxicity: 'moderate',
    images: [],
    careTips: [
      'Water when top 2 inches of soil are dry',
      'Prefers bright indirect light',
      'Wipe leaves occasionally to remove dust',
      'Provide a moss pole for support',
    ],
    description:
      'The Swiss Cheese Plant is a tropical perennial known for its distinctive split leaves. Native to Central America, it makes an excellent indoor plant.',
    similarSpecies: ['plant-002', 'plant-003'],
  },
  {
    id: 'plant-002',
    commonName: 'Pothos',
    latinName: 'Epipremnum aureum',
    family: 'Araceae',
    tags: ['indoor', 'trailing', 'easy'],
    light: 'medium',
    water: 'moderate',
    soil: 'loamy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Very forgiving with watering',
      'Tolerates low light conditions',
      'Can be propagated easily in water',
      'Trim to maintain bushy growth',
    ],
    description:
      'Also known as Devil\'s Ivy, this trailing vine is one of the easiest houseplants to grow. Perfect for beginners.',
    similarSpecies: ['plant-001', 'plant-004'],
  },
  {
    id: 'plant-003',
    commonName: 'Snake Plant',
    latinName: 'Sansevieria trifasciata',
    family: 'Asparagaceae',
    tags: ['indoor', 'succulent', 'air-purifying'],
    light: 'low',
    water: 'low',
    soil: 'sandy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Water every 2-3 weeks',
      'Excellent for low-light areas',
      'Rarely needs fertilizing',
      'Tolerates neglect very well',
    ],
    description:
      'A hardy succulent with striking upright leaves. Known for its air-purifying qualities and extreme drought tolerance.',
    similarSpecies: ['plant-005'],
  },
  {
    id: 'plant-004',
    commonName: 'Peace Lily',
    latinName: 'Spathiphyllum wallisii',
    family: 'Araceae',
    tags: ['indoor', 'flowering', 'air-purifying'],
    light: 'medium',
    water: 'high',
    soil: 'loamy',
    toxicity: 'moderate',
    images: [],
    careTips: [
      'Keep soil consistently moist',
      'Enjoys high humidity',
      'Will droop when thirsty',
      'Remove spent flowers',
    ],
    description:
      'Elegant plant with glossy leaves and white flowers. Excellent at removing toxins from the air.',
    similarSpecies: ['plant-002'],
  },
  {
    id: 'plant-005',
    commonName: 'Aloe Vera',
    latinName: 'Aloe barbadensis miller',
    family: 'Asphodelaceae',
    tags: ['succulent', 'medicinal', 'easy'],
    light: 'bright',
    water: 'low',
    soil: 'sandy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Water deeply but infrequently',
      'Needs bright indirect light',
      'Use well-draining soil',
      'Gel has healing properties',
    ],
    description:
      'A succulent plant species with medicinal properties. The gel inside its leaves can soothe burns and skin irritations.',
    similarSpecies: ['plant-003'],
  },
  {
    id: 'plant-006',
    commonName: 'Fiddle Leaf Fig',
    latinName: 'Ficus lyrata',
    family: 'Moraceae',
    tags: ['indoor', 'tree', 'statement'],
    light: 'bright',
    water: 'moderate',
    soil: 'loamy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Rotate regularly for even growth',
      'Needs bright filtered light',
      'Water when top inch is dry',
      'Dislikes being moved',
    ],
    description:
      'Popular indoor tree with large, violin-shaped leaves. Can grow quite tall and makes a dramatic statement.',
    similarSpecies: ['plant-007'],
  },
  {
    id: 'plant-007',
    commonName: 'Rubber Plant',
    latinName: 'Ficus elastica',
    family: 'Moraceae',
    tags: ['indoor', 'tree', 'easy'],
    light: 'bright',
    water: 'moderate',
    soil: 'loamy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Wipe leaves to keep them shiny',
      'Prefers bright indirect light',
      'Water when soil surface is dry',
      'Can grow very large',
    ],
    description:
      'A robust indoor tree with thick, glossy leaves. Easy to care for and can tolerate some neglect.',
    similarSpecies: ['plant-006'],
  },
  {
    id: 'plant-008',
    commonName: 'Spider Plant',
    latinName: 'Chlorophytum comosum',
    family: 'Asparagaceae',
    tags: ['indoor', 'hanging', 'easy', 'air-purifying'],
    light: 'medium',
    water: 'moderate',
    soil: 'loamy',
    toxicity: 'none',
    images: [],
    careTips: [
      'Produces baby plants (spiderettes)',
      'Tolerates various light conditions',
      'Water regularly in growing season',
      'Non-toxic to pets',
    ],
    description:
      'Graceful arching leaves with plantlets that dangle like spiders. One of the most adaptable houseplants.',
    similarSpecies: ['plant-002'],
  },
  {
    id: 'plant-009',
    commonName: 'ZZ Plant',
    latinName: 'Zamioculcas zamiifolia',
    family: 'Araceae',
    tags: ['indoor', 'low-light', 'easy'],
    light: 'low',
    water: 'low',
    soil: 'loamy',
    toxicity: 'mild',
    images: [],
    careTips: [
      'Extremely drought tolerant',
      'Thrives in low light',
      'Water only when soil is dry',
      'Slow growing but very hardy',
    ],
    description:
      'Nearly indestructible plant with glossy, dark green leaves. Perfect for low-light spaces and forgetful waterers.',
    similarSpecies: ['plant-003'],
  },
  {
    id: 'plant-010',
    commonName: 'Boston Fern',
    latinName: 'Nephrolepis exaltata',
    family: 'Nephrolepidaceae',
    tags: ['indoor', 'fern', 'hanging'],
    light: 'medium',
    water: 'high',
    soil: 'loamy',
    toxicity: 'none',
    images: [],
    careTips: [
      'Needs high humidity',
      'Keep soil evenly moist',
      'Mist regularly',
      'Prefers cool temperatures',
    ],
    description:
      'Lush, feathery fronds make this fern a classic choice. Requires more attention than most houseplants but worth the effort.',
    similarSpecies: ['plant-004'],
  },
];

// Function to search plants by name
export const searchPlants = (query: string): Plant[] => {
  const lowercaseQuery = query.toLowerCase();
  return samplePlants.filter(
    (plant) =>
      plant.commonName.toLowerCase().includes(lowercaseQuery) ||
      plant.latinName.toLowerCase().includes(lowercaseQuery) ||
      plant.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
};

// Function to get plant by ID
export const getPlantById = (id: string): Plant | undefined => {
  return samplePlants.find((plant) => plant.id === id);
};

// Function to get plants by filter
export const filterPlants = (filters: {
  light?: Plant['light'];
  water?: Plant['water'];
  tags?: string[];
}): Plant[] => {
  return samplePlants.filter((plant) => {
    if (filters.light && plant.light !== filters.light) return false;
    if (filters.water && plant.water !== filters.water) return false;
    if (
      filters.tags &&
      !filters.tags.some((tag) => plant.tags.includes(tag))
    )
      return false;
    return true;
  });
};
