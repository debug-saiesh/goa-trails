// The destinations page, trip planner and itinerary all use this list.
const places = [
  {
    id: 'agonda', name: 'Agonda Beach', area: 'Canacona', type: 'Beaches',
    alt: 'A wooden boat on a palm-fringed stretch of sand',
    highlight: 'A long beach walk', time: 'Early morning',
    description: 'Palms and casuarinas line this long stretch of sand. Walk towards the headland and look back for a view of the whole bay. The wide shore leaves plenty of space for a quiet morning with a book.',
    tip: 'Give any fenced turtle nesting areas a wide berth.'
  },
  {
    id: 'fontainhas', name: 'Fontainhas', area: 'Panaji', type: 'Heritage',
    alt: 'Yellow houses, colourful shutters and bougainvillea on a narrow street',
    highlight: 'Architecture and street photography', time: 'Morning',
    description: 'Follow the lanes of Panaji’s Latin Quarter past tiled roofs, bright façades and shaded balconies. Look closely at the window frames and hand-painted ceramic nameplates. A slow walk brings out the details.',
    tip: 'These houses are lived in. Keep doorways clear and respect no-photo signs.'
  },
  {
    id: 'dudhsagar', name: 'Dudhsagar Falls', area: 'Dharbandora', type: 'Nature',
    alt: 'White water cascading behind a railway bridge in the Western Ghats',
    highlight: 'Forest and waterfall views', time: 'A day of its own',
    description: 'In the Western Ghats, white streams of water spill down a dark rock face surrounded by thick forest. The name Dudhsagar means “sea of milk”. A railway bridge crosses the face of the falls.',
    tip: 'Access changes with the season. Check the forest department’s latest entry arrangements before travelling.'
  },
  {
    id: 'aguada', name: 'Fort Aguada', area: 'Sinquerim', type: 'Heritage',
    alt: 'A white lighthouse above warm laterite fort walls',
    highlight: 'Coastal history', time: 'Morning',
    description: 'Look out towards the Arabian Sea from this hilltop fort near Sinquerim. The old lighthouse and red-brown laterite walls mark the headland where ships once stopped to replenish their water.',
    tip: 'Search for the upper fort when planning a visit to the lighthouse grounds.'
  },
  {
    id: 'palolem', name: 'Palolem Beach', area: 'Canacona', type: 'Beaches',
    alt: 'A curved bay with golden sand and small fishing boats',
    highlight: 'A sunset walk', time: 'Late afternoon',
    description: 'The curve of the bay draws the eye from one rocky headland to the other. Watch the fishing boats from the shore, then walk along the palm-lined sand as the colours change towards sunset.',
    tip: 'Pair this stop with Agonda for a day along the southern coast.'
  },
  {
    id: 'chorao', name: 'Dr Salim Ali Bird Sanctuary', area: 'Chorão', type: 'Nature',
    alt: 'A shaded wooden path through tangled mangroves',
    highlight: 'Birdwatching', time: 'Early morning',
    description: 'The mangroves at the western end of Chorão Island are home to birds along the Mandovi estuary. Watch for movement between the roots and along the edges of the tidal creeks.',
    tip: 'Bring binoculars and check tide conditions and visiting hours before you leave.'
  },
  {
    id: 'basilica', name: 'Basilica of Bom Jesus', area: 'Old Goa', type: 'Heritage',
    alt: 'Detailed reddish stone façade of the basilica in Old Goa',
    highlight: 'Baroque architecture', time: 'Outside service times',
    description: 'The richly carved façade is the first thing you see on approaching this church in Old Goa. Inside, the gilded altar and the tomb of St Francis Xavier tell another part of its story.',
    tip: 'This is an active church. Dress respectfully and check visiting hours before you go.'
  },
  {
    id: 'vagator', name: 'Vagator Beach', area: 'Bardez', type: 'Beaches',
    alt: 'A sunset reflected in the water around dark shoreline rocks',
    highlight: 'Sunset colours', time: 'Late afternoon',
    description: 'Dark rocks break up the shoreline at the foot of Vagator’s red cliffs. Find a spot on the sand and watch the light move across the rock pools towards evening.',
    tip: 'Leave enough time to get back from the beach before dark.'
  },
  {
    id: 'divar', name: 'Divar Island', area: 'Tiswadi', type: 'Nature',
    alt: 'A palm-lined road leading through green paddy fields',
    highlight: 'Village lanes and paddy fields', time: 'Afternoon',
    description: 'A short ferry ride on the Mandovi leads to village roads, old houses and open fields. Take the afternoon to look around, stopping at a village bakery or watching boats pass at the ferry landing.',
    tip: 'Check the return ferry at the landing and allow time for the crossing.'
  },
  {
    id: 'cola', name: 'Cola Beach', area: 'Canacona', type: 'Beaches',
    alt: 'A green lagoon behind a strip of golden sand beside the sea',
    highlight: 'Lagoon views', time: 'Morning',
    description: 'Here a narrow stretch of sand separates the sea from a freshwater lagoon. Look from one side to the other for two different colours of water framed by tall coconut palms.',
    tip: 'Check the approach road locally and allow extra time for the last stretch.'
  }
];

// Longer itineraries include the earlier days in order.
const days = [
  {
    name: 'The streets of Panaji and Old Goa',
    stops: [
      ['fontainhas', 'Morning', 'Walk the lanes before the day warms up, then stop for fresh Goan bread in Panaji.'],
      ['basilica', 'Afternoon', 'Head east to Old Goa. Leave time to look at the carved stonework and walk around the church square.']
    ]
  },
  {
    name: 'A lighthouse and a sunset',
    stops: [
      ['aguada', 'Morning', 'Begin at the upper fort for the old lighthouse and views across the water. Break for lunch near Sinquerim.'],
      ['vagator', 'Late afternoon', 'Spend the end of the day on the northern coast, watching the colours shift on the rocks.']
    ]
  },
  {
    name: 'Two islands on the Mandovi',
    stops: [
      ['chorao', 'Early morning', 'Take the ferry to Chorão. Start with a quiet stretch of birdwatching in the mangroves.'],
      ['divar', 'Afternoon', 'Allow time for the ferry connections to Divar. Explore the village lanes and check the return crossing before evening.']
    ]
  }
];
