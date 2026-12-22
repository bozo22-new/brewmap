export type Cafe = {
  id: string;
  name: string;
  area: string;
  description: string;
  price: string;
  rating: string;
  reviews: number;
  image: string;
  tags: string[];
  wifi: boolean;
  outlets: boolean;
  quiet: boolean;
  outdoor: boolean;
  mapsQuery: string;
  sourceUrl: string;
  featured?: boolean;
  latitude?: number;
  longitude?: number;
};

// Real venue candidates researched from official venue pages and current public listings.
// A false amenity means "not verified/listed yet", not necessarily that the venue lacks it.
// Ratings/review counts are snapshots and should be refreshed before public launch.
export const cafes: Cafe[] = [
  {
    id: "soroco-house-anna-nagar",
    name: "Soroco House",
    area: "Anna Nagar",
    description:
      "A specialty-coffee café with a full coffee bar, all-day kitchen and Mexican food collaboration. Its menu includes espresso, pour-over, AeroPress and traditional filter kaapi.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=85",
    tags: ["Specialty coffee", "Brunch"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Soroco House, 68/1 AD Block 2nd Street, Shanthi Colony, Anna Nagar, Chennai 600040",
      latitude: 13.08317,
      longitude: 80.20887,
    sourceUrl: "https://soroco.coffee/outlets/anna-nagar",
    featured: true,
  },
  {
    id: "blume-cafe",
    name: "Blume Café",
    area: "Anna Nagar",
    description:
      "An Anna Nagar café with artisanal coffee, intimate seating and a design-led interior intended for relaxed conversations.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=900&q=85",
    tags: ["Specialty coffee", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "Blume Cafe, 42 Third Avenue, Anna Nagar East, Chennai 600102",
    latitude: 13.09144,
    longitude: 80.20073,
    sourceUrl: "https://blumecafe.in/",
  },
  {
    id: "sucre-et-sale",
    name: "Sucré et salé",
    area: "Anna Nagar",
    description:
      "A French-style café and crêperie known for sweet and savoury crêpes, sandwiches, tartines and classic desserts.",
    price: "—",
    rating: "4.7",
    reviews: 1532,
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=900&q=85",
    tags: ["Desserts", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Sucre et sale, AG-89 3rd Cross Street, Anna Nagar, Chennai 600040",
      latitude: 13.08142,
      longitude: 80.21615,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "glens-bakehouse-anna-nagar",
    name: "Glen's Bakehouse",
    area: "Anna Nagar",
    description:
      "A bakery-café serving baked goods, desserts, coffee drinks and a broad menu of café-style meals.",
    price: "—",
    rating: "4.2",
    reviews: 2770,
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=900&q=85",
    tags: ["Bakery", "Desserts", "Brunch"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "Glen's Bakehouse, AC18 5th Avenue, Anna Nagar, Chennai 600040",
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Glens+Bakehouse+Anna+Nagar+Chennai",
      latitude: 13.08427,
      longitude: 80.21028,
  },
  {
    id: "soroco-house-omr",
    name: "Soroco House",
    area: "OMR",
    description:
      "A specialty-coffee bar inside Citadines OMR serving single-estate Tamil Nadu coffee, sandwiches, wraps and freshly made bakes. Garden seating is available outside the bar.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=900&q=85",
    tags: ["Specialty coffee", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Soroco House, Citadines OMR, Rajiv Gandhi IT Expressway, Sholinganallur, Chennai 600119",
    latitude: 12.90047,
    longitude: 80.22721,
    sourceUrl: "https://soroco.coffee/outlets/omr",
  },
  {
    id: "soroco-house-nungambakkam",
    name: "Soroco House",
    area: "Nungambakkam",
    description:
      "A courtyard coffee bar at Wallace Garden serving the brand's specialty coffee, teas and retail coffee beans, next to Amadora.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&q=85",
    tags: ["Specialty coffee", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Soroco House, 23 Wallace Garden 3rd Street, Nungambakkam, Chennai 600006",
    latitude: 13.06115,
    longitude: 80.24943,
    sourceUrl: "https://soroco.coffee/outlets",
  },
  {
    id: "dou-alwarpet",
    name: "DOU",
    area: "Alwarpet",
    description:
      "A café-bakery on Cenotaph Road with coffee, brunch and a menu spanning baked goods and savoury café dishes.",
    price: "—",
    rating: "4.4",
    reviews: 2352,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=85",
    tags: ["Brunch", "Bakery", "Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "DOU, 25 2nd Cross Street, 11 Cenotaph Road, Sri Ram Nagar, Alwarpet, Chennai 600018",
    latitude: 13.03151,
    longitude: 80.24686,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
    featured: true,
  },
  {
    id: "beachville-coffee-roasters",
    name: "Beachville Coffee Roasters",
    area: "Alwarpet",
    description:
      "A roastery-café focused on freshly roasted Indian coffees, espresso drinks and slower manual brewing methods such as pour-over.",
    price: "—",
    rating: "4.3",
    reviews: 818,
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=900&q=85",
    tags: ["Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Beachville Coffee Roasters, 99 St Mary's Road, Alwarpet, Chennai 600018",
      latitude: 13.02910,
      longitude: 80.25539,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
    featured: true,
  },
  {
    id: "eleven-eleven-select",
    name: "Eleven Eleven Select",
    area: "Alwarpet",
    description:
      "A café and pâtisserie combining specialty coffee, desserts and an all-day menu of continental-style dishes.",
    price: "—",
    rating: "4.5",
    reviews: 1130,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=85",
    tags: ["Desserts", "Brunch", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Eleven Eleven Select, 40 Maharaja Surya Road, Venus Colony, Alwarpet, Chennai 600018",
      latitude: 13.03956,
      longitude: 80.25375,
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Eleven+Eleven+Select+Alwarpet+Chennai",
  },
  {
    id: "sortd-cafe",
    name: "Sortd Cafe",
    area: "Alwarpet",
    description:
      "A café with full meals, specialty coffee and bookable work pods and meeting rooms. Work facilities are described by the venue; check availability and terms before visiting.",
    price: "—",
    rating: "4.0",
    reviews: 4,
    image:
      "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=900&q=85",
    tags: ["Work & study", "Specialty coffee"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Sortd Cafe, 27 Sir CV Raman Road, Sriram Colony, Alwarpet, Chennai 600018",
    latitude: 13.03484,
    longitude: 80.25631,
    sourceUrl: "https://thirddesk.co/india/chennai",
  },
  {
    id: "southwest-coffee-roasters",
    name: "Southwest Coffee Roasters",
    area: "Nungambakkam",
    description:
      "A coffee roastery-café in Mahalingapuram serving espresso-based drinks and its own roasted coffee, with work-style seating options noted in public listings.",
    price: "—",
    rating: "4.5",
    reviews: 679,
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=85",
    tags: ["Specialty coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: true,
    outdoor: false,
    mapsQuery:
      "Southwest Coffee Roasters, Shops 4 5 6 Emelem Complex, Mahalingapuram, Nungambakkam, Chennai 600034",
    latitude: 13.05696,
    longitude: 80.23461,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
    featured: true,
  },
  {
    id: "coffee-since-1999",
    name: "Coffee? Since 1999",
    area: "Nungambakkam",
    description:
      "An all-day café in Thousand Lights with espresso drinks, cold coffee, desserts and breakfast-to-dinner options.",
    price: "—",
    rating: "4.4",
    reviews: 1590,
    image:
      "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?w=900&q=85",
    tags: ["Brunch", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Coffee Since 1999, 1 Pycrofts Garden Road, Thousand Lights, Chennai 600006",
      latitude: 13.06291,
      longitude: 80.24991,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "cafe-xo",
    name: "Cafe XO",
    area: "Nungambakkam",
    description:
      "A small café off Valluvar Kottam High Road, with coffee favourites including hazelnut latte and cold brew alongside comfort food.",
    price: "—",
    rating: "4.7",
    reviews: 208,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&q=85",
    tags: ["Coffee date", "Cosy"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cafe XO, 211 Valluvar Kottam High Road, Tirumurthy Nagar, Nungambakkam, Chennai 600034",
    latitude: 13.05325,
    longitude: 80.24236,
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Cafe+XO+Nungambakkam+Chennai",
  },
  {
    id: "dou-nungambakkam",
    name: "DOU",
    area: "Nungambakkam",
    description:
      "A café-bakery at Rutland Gate with specialty coffee, all-day breakfast, brunch, viennoiserie and savoury plates.",
    price: "—",
    rating: "4.6",
    reviews: 423,
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85",
    tags: ["Brunch", "Bakery", "Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "DOU, 7 Old 4 Rutland Gate 5th Street, Nungambakkam, Chennai 600006",
    latitude: 13.05948,
    longitude: 80.25090,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "sandys-chocolate-laboratory",
    name: "Sandy's Chocolate Laboratory",
    area: "Nungambakkam",
    description:
      "A dessert-forward café and chocolate shop known for chocolate drinks, brownies, cakes and an all-day kitchen.",
    price: "—",
    rating: "4.1",
    reviews: 76,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85",
    tags: ["Desserts", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Sandy's Chocolate Laboratory, 16/1 Wallace Garden 2nd Street, Nungambakkam, Chennai 600006",
      latitude: 13.0604,
      longitude: 80.24802,
    sourceUrl: "https://thirddesk.co/india/chennai",
  },
  {
    id: "glow-cafe",
    name: "Glow Cafe",
    area: "Nungambakkam",
    description:
      "An ambience-led café on Haddows Road serving continental and Italian-style café food, with indoor and outdoor seating listed.",
    price: "—",
    rating: "4.3",
    reviews: 1157,
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&q=85",
    tags: ["Outdoor seating", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Glow Cafe, Haddows Road 1st Street, Thousand Lights West, Nungambakkam, Chennai 600006",
    latitude: 13.06162,
    longitude: 80.24845,
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Glow+Cafe+Nungambakkam+Chennai",
  },
  {
    id: "third-wave-adyar",
    name: "Third Wave Coffee",
    area: "Adyar",
    description:
      "A coffee-focused café serving a range of drinks made with coffees sourced from Indian producers.",
    price: "—",
    rating: "4.3",
    reviews: 182,
    image:
      "https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=900&q=85",
    tags: ["Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, First Main Road, Indira Nagar, Adyar, Chennai 600020",
    latitude: 12.99864,
    longitude: 80.25160,
    sourceUrl: "https://stores.thirdwavecoffeeroasters.com/location/chennai",
    featured: true,
  },
  {
    id: "the-avenue-cafe-bronies",
    name: "The Avenue Café by Bronies",
    area: "Adyar",
    description:
      "A bakery and dessert-led café in Shastri Nagar, with Italian-style café options alongside coffee.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=900&q=85",
    tags: ["Bakery", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Avenue Cafe by Bronies, 32 First Avenue, Shastri Nagar, Adyar, Chennai",
    latitude: 13.00130,
    longitude: 80.25944,
    sourceUrl: "https://chennaisorted.in/locations/adyar/",
  },
  {
    id: "kis-cafe",
    name: "KIS Café",
    area: "Adyar",
    description:
      "A neighbourhood café on Kasturba Nagar's Second Main Road for a meal or snack.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=900&q=85",
    tags: ["Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "KIS Cafe, ID 3A Kasturba Nagar 2nd Main Road, Adyar, Chennai",
    latitude: 13.00580,
    longitude: 80.25108,
    sourceUrl: "https://chennaisorted.in/locations/adyar/",
  },
  {
    id: "cocoa-creme-adyar",
    name: "Cocoa & Creme Rooftop Café",
    area: "Adyar",
    description:
      "A rooftop café in Gandhi Nagar, Adyar, suited to a sit-down catch-up over café food and drinks.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85",
    tags: ["Coffee date", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Cocoa and Creme Rooftop Cafe, 53 26 4th Floor, Gandhi Nagar 1st Main Road, Adyar, Chennai",
    latitude: 13.00710,
    longitude: 80.25424,
    sourceUrl: "https://chennaisorted.in/locations/adyar/",
  },
  {
    id: "third-wave-besant-nagar",
    name: "Third Wave Coffee",
    area: "Besant Nagar",
    description:
      "A coffee-focused café on Fourth Main Road serving drinks made with coffees sourced from Indian producers.",
    price: "—",
    rating: "4.1",
    reviews: 783,
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=900&q=85",
    tags: ["Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, 15/4 Fourth Main Road, Besant Nagar, Chennai 600090",
    latitude: 13.00094,
    longitude: 80.26918,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-besant-nagar-chennai",
  },
  {
    id: "fili-cafe-besant-nagar",
    name: "FiLLi Cafe",
    area: "Besant Nagar",
    description:
      "A café serving FiLLi's signature Zafran Chai alongside a broader café menu. Wi-Fi is listed by the venue.",
    price: "—",
    rating: "4.3",
    reviews: 63,
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&q=85",
    tags: ["Tea", "Catch up"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "FiLLi Cafe, 1st Floor 15/4 Fourth Main Road, Besant Nagar, Chennai 600090",
      latitude: 13.0009475,
      longitude: 80.2691809,
    sourceUrl: "https://fillicafe.com/in/stores/chennai/besant-nagar",
  },
  {
    id: "play-bae-cafe",
    name: "Play Bae Café",
    area: "Besant Nagar",
    description:
      "A beach-side café where board games and ceramic painting add an activity to the café visit.",
    price: "—",
    rating: "4.6",
    reviews: 355,
    image:
      "https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=900&q=85",
    tags: ["Catch up", "Games"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Play Bae Cafe, 1st Floor 13 Fifth Avenue, Besant Nagar, Chennai 600090",
    latitude: 13.00279,
    longitude: 80.27223,
    sourceUrl:
      "https://wishiknewbgd.com/community/cafes/play-bae-cafe-besant-nagar",
  },
  {
    id: "cafe-ave",
    name: "Cafe Ave",
    area: "Besant Nagar",
    description:
      "A compact neighbourhood café with specialty coffee, pastries, cakes and a concise all-day food menu.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=900&q=85",
    tags: ["Specialty coffee", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cafe Ave, M46 2 First Main Road, RBI Quarters, Besant Nagar, Chennai 600090",
    latitude: 12.99807,
    longitude: 80.26508,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "coffee-shastra",
    name: "Coffee Shastra",
    area: "T. Nagar",
    description:
      "A high-footfall coffee shop known for traditional South Indian filter coffee and quick snacks.",
    price: "—",
    rating: "4.4",
    reviews: 2440,
    image:
      "https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=900&q=85",
    tags: ["Filter coffee", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "Coffee Shastra, 15/35 Bazullah Road, T Nagar, Chennai 600017",
    latitude: 13.04695,
    longitude: 80.23707,
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Coffee+Shastra+T+Nagar+Chennai",
  },
  {
    id: "perch-tnagar",
    name: "Perch",
    area: "T. Nagar",
    description:
      "An all-day café with espresso drinks, cold brews and a substantial food menu.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=900&q=85",
    tags: ["Brunch", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Perch, 19 Vidyodaya First Cross Street, T Nagar, Chennai 600017",
    latitude: 13.05038,
    longitude: 80.24296,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "we-brew-tnagar",
    name: "We Brew",
    area: "T. Nagar",
    description:
      "A coffee-and-patisserie stop offering espresso drinks, hand-poured single-origin coffee and pastries.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=85",
    tags: ["Specialty coffee", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "We Brew, 41 Unnamalai Ammal Street, T Nagar, Chennai 600017",
    latitude: 13.04979,
    longitude: 80.23331,
    sourceUrl: "https://www.indiancoffeestories.com/cafes/city/chennai",
  },
  {
    id: "madras-coffee-house-tnagar",
    name: "Madras Coffee House",
    area: "T. Nagar",
    description:
      "A quick-stop coffee shop serving South Indian filter coffee and snacks in the busy T. Nagar shopping district.",
    price: "—",
    rating: "4.2",
    reviews: 1747,
    image:
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=900&q=85",
    tags: ["Filter coffee", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Madras Coffee House, 10 Rajan Street, Rama Kamath Puram, T Nagar, Chennai 600017",
    latitude: 13.04701,
    longitude: 80.23680,
    sourceUrl: "https://www.madrascoffeehouse.com/stores",
  },
  {
    id: "starbucks-tnagar",
    name: "Starbucks",
    area: "T. Nagar",
    description:
      "A familiar coffee chain location on GN Chetty Road, with espresso-based drinks and a standard café menu.",
    price: "—",
    rating: "4.5",
    reviews: 1030,
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&q=85",
    tags: ["Coffee date", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "Starbucks, 159/72 GN Chetty Road, T Nagar, Chennai 600017",
    latitude: 13.04169,
    longitude: 80.23458,
    sourceUrl:
      "https://www.google.com/maps/search/?api=1&query=Starbucks+GN+Chetty+Road+Chennai",
  },
  {
    id: "kini-cafe-velachery",
    name: "Kini's Cafe",
    area: "Velachery",
    description:
      "A café serving global comfort food, burgers, pasta, desserts and specialty beverages.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85",
    tags: ["Brunch", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: "Kini's Cafe, Velachery, Chennai, Tamil Nadu 600042",
    latitude: 12.99083,
    longitude: 80.21893,
    sourceUrl: "https://kiniscafe.com/",
  },
];

export const areas = [
  "All areas",
  "Adyar",
  "Anna Nagar",
  "Alwarpet",
  "Besant Nagar",
  "Nungambakkam",
  "T. Nagar",
  "Velachery",
  "OMR",
];