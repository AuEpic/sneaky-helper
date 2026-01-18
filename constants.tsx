
import { Collectible } from './types';

export const GAME_DATA: Record<string, Collectible[]> = {
  Mushrooms: [
    { id: 'm1', name: 'Violet Webcap', location: 'Under Apple Trees', rarity: 'Rare', description: 'Often found near specific apple trees in the campground.' },
    { id: 'm2', name: 'Lobster Mushroom', location: 'Island', rarity: 'Rare', description: 'Spawns in the rich duck territory on the island.' },
    { id: 'm3', name: 'Witch’s Cauldron', location: 'Halloween Event', rarity: 'Seasonal', description: 'Most common during the Halloween season.' },
    { id: 'm4', name: 'Truffle', location: 'Buried (Dog Required)', rarity: 'Legendary', description: 'Needs a high-level dog to sniff out.' },
    { id: 'm5', name: 'Chanterelle', location: 'Forest', rarity: 'Common', description: 'Standard mushroom found in wooded areas.' }
  ],
  Caches: [
    { id: 'c1', name: 'Sewer Cache #1', location: 'Sewer System', requirements: 'Scuba Gear', description: 'Hidden behind a waterfall in the lower tunnels.' },
    { id: 'c2', name: 'Port Cache', location: 'The Port', requirements: 'Junior Supervisor Outfit', description: 'Inside the high-security warehouse area.' },
    { id: 'c3', name: 'Town Hall Basement', location: 'Town Hall', requirements: 'Night-time', description: 'Located in the B2 level restricted zone.' },
    { id: 'c4', name: 'Mountain Peak Box', location: 'Ski Resort Peak', description: 'Requires taking the chairlift to the very top and walking past the lodge.' }
  ],
  Fish: [
    { id: 'f1', name: 'Sturgeon', location: 'Lower River', rarity: 'Legendary', description: 'Found in the hidden deep pool at the bottom of the river.' },
    { id: 'f2', name: 'Goldfish', location: 'Secret Log Tunnel', rarity: 'Legendary', description: 'Accessed through a hidden pond on the mountain road.' },
    { id: 'f3', name: 'Cavefish', location: 'Cave Lake', rarity: 'Rare', description: 'Only spawns in the deep cave systems.' }
  ],
  Cassettes: [
    { id: 'cs1', name: 'USS Never Coming Back', location: 'Secure Warehouse', description: 'Hidden inside a crate in the port warehouse.' },
    { id: 'cs2', name: 'Ocean', location: 'Open Sea', description: 'Floating near the shipwreck out in the marina.' },
    { id: 'cs3', name: 'Dog House Beat', location: 'Dog House', description: 'Inside the dog house while the dog is away.' }
  ],
  MapPieces: [
    { id: 'mp1', name: 'Piece 1: Campground', location: 'Campground Office', requirements: 'Stealth', description: 'Hidden in the park ranger office.' },
    { id: 'mp2', name: 'Piece 2: Fishing', location: 'Lake', requirements: 'Fishing Rod', description: 'Caught by fishing in the specific sparkling spot at the lake.' }
  ],
  Telephones: [
    { id: 't1', name: 'Construction Duck', location: 'The Bend', extraInfo: '555-2825', description: 'Call to order buildings, furniture, and major upgrades.' },
    { id: 't2', name: 'The Port', location: 'The Port', extraInfo: '555-7678', description: 'Check on cargo shipments and port status.' },
    { id: 't3', name: 'The Bank', location: 'Town', extraInfo: '555-2265', description: 'Manage your savings and investments remotely.' },
    { id: 't4', name: 'Town Hall', location: 'Town', extraInfo: '555-8696', description: 'Reach the records department or mayor\'s office.' },
    { id: 't5', name: 'Police Station', location: 'Town', extraInfo: '555-7654', description: 'Report crimes or check in with the chief.' },
    { id: 't6', name: 'Hospital', location: 'Town', extraInfo: '555-4677', description: 'Call for medical records or emergency services.' },
    { id: 't7', name: 'Fire Station', location: 'Town', extraInfo: '555-3473', description: 'Contact the fire department for emergencies.' },
    { id: 't8', name: 'The Marina', location: 'Marina', extraInfo: '555-6274', description: 'Boat rentals and sea-related inquiries.' }
  ]
};

export const REGIONS = [
  'Campground',
  'Town',
  'Marina',
  'Island',
  'Ski Resort',
  'The Port',
  'Sewer',
  'Race Track'
];
