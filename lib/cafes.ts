import type { Hours } from "./hours";
import listedHours from "./hours.json";
import openCafes from "./open-cafes.json";
import researched from "./researched.json";
import { createStandIns } from "./stand-ins";

export type Cafe = {
  id: string;
  name: string;
  area: string;
  description: string;
  price: string;
  rating: string;
  reviews: number;
  image?: string;
  tags: string[];
  wifi: boolean;
  outlets: boolean;
  quiet: boolean;
  outdoor: boolean;
  mapsQuery: string;
  sourceUrl: string;
  // From the café's own site or its public listing; missing when neither gives them.
  hours?: Hours;
  featured?: boolean;
  // Imported in bulk from open data and not checked by hand.
  unchecked?: boolean;
  latitude?: number;
  longitude?: number;
};

// Real venue candidates researched from official venue pages and current public listings.
// A false amenity means "not verified/listed yet", not necessarily that the venue lacks it.
// Ratings/review counts are snapshots and should be refreshed before public launch.
const checkedCafes: Cafe[] = [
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
  {
    id: "backstory-coffee-anna-nagar",
    name: "Backstory Coffee",
    area: "Anna Nagar",
    description:
      "A vegetarian coffee shop in Anna Nagar East that opens in the afternoon and stays open until midnight. Pets are welcome and there is seating outside.",
    price: "—",
    rating: "4.7",
    reviews: 86,
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900&q=85",
    tags: ["Catch up", "Desserts", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Backstory Coffee, 1 6th Street, D Block, Anna Nagar East, Chennai",
    latitude: 13.0855264,
    longitude: 80.2248326,
    sourceUrl:
      "https://www.eazydiner.com/chennai/backstory-coffee-anna-nagar-east-chennai-709962",
  },
  {
    id: "duca-alwarpet",
    name: "DUCA",
    area: "Alwarpet",
    description:
      "A bungalow café on a quiet Alwarpet lane, with tables under the trees. The kitchen covers Continental and pan-Asian plates, and it opens at 8 am for breakfast.",
    price: "—",
    rating: "4.4",
    reviews: 107,
    image:
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=900&q=85",
    tags: ["Brunch", "Coffee date", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "DUCA, 5B Ramachandra Avenue, Seethammal Colony, Alwarpet, Chennai",
    latitude: 13.0359684,
    longitude: 80.2543384,
    sourceUrl:
      "https://www.eazydiner.com/chennai/duca-alwarpet-chennai-718435",
  },
  {
    id: "kup-alwarpet",
    name: "KUP Modern Kitchen & Coffee Bar",
    area: "Alwarpet",
    description:
      "The Alwarpet branch of KUP, with a patio, coffee made from single-estate Indian beans and an all-day brunch menu. It stays open until 2 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=85",
    tags: ["Specialty coffee", "Brunch", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "KUP Modern Kitchen & Coffee Bar, Old 16 New 31, 3rd Street, Alwarpet, Chennai",
    latitude: 13.0314473,
    longitude: 80.2572203,
    sourceUrl:
      "https://www.eazydiner.com/chennai/kup-coffee-roasters-alwarpet-chennai-702609",
  },
  {
    id: "pumpkin-tales",
    name: "Pumpkin Tales",
    area: "Alwarpet",
    description:
      "An all-day breakfast restaurant with its own bakery on the ground floor. The menu runs from eggs, pancakes and sourdough to Burmese noodle bowls, starting at 7 am.",
    price: "—",
    rating: "4.5",
    reviews: 23,
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=900&q=85",
    tags: ["Brunch", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Pumpkin Tales, 20 Bheemanna Mudali Garden Street, Alwarpet, Chennai",
    latitude: 13.0337519,
    longitude: 80.2552267,
    sourceUrl:
      "https://www.eazydiner.com/chennai/pumpkin-tales-alwarpet-chennai-707674",
  },
  {
    id: "maison-indulgence",
    name: "Maison Indulgence",
    area: "Alwarpet",
    description:
      "A pet-friendly café serving coffee, pizza and a long list of desserts, open until 2 am.",
    price: "—",
    rating: "4.2",
    reviews: 737,
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&q=85",
    tags: ["Desserts", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Maison Indulgence, 19 Co-operative Colony Road, Austin Nagar, Alwarpet, Chennai",
    latitude: 13.0303324,
    longitude: 80.2486463,
    sourceUrl:
      "https://www.eazydiner.com/chennai/maison-indulgence-alwarpet-chennai-705283",
  },
  {
    id: "kup-nungambakkam",
    name: "KUP Modern Kitchen & Coffee Bar",
    area: "Nungambakkam",
    description:
      "A minimalist coffee bar that serves espresso, cold brew and all-day brunch until 2 am. Bakes come from the counter by the entrance.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=900&q=85",
    tags: ["Specialty coffee", "Brunch", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "KUP Modern Kitchen & Coffee Bar, 7/2 Pycrofts Garden Road, Thousand Lights West, Chennai",
    latitude: 13.0631507,
    longitude: 80.2503945,
    sourceUrl:
      "https://www.eazydiner.com/chennai/kup-modern-kitch-coffee-bar-thousand-lights-chennai-692361",
  },
  {
    id: "the-bistrograph",
    name: "The Bistrograph",
    area: "Adyar",
    description:
      "A photography-themed bistro in Shastri Nagar that can print your picture on the foam of your coffee. Wood-fired pizza and outdoor tables too.",
    price: "—",
    rating: "4.4",
    reviews: 1376,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=85",
    tags: ["Catch up", "Coffee date", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "The Bistrograph, 13 10th Cross Street, Shastri Nagar, Adyar, Chennai",
    latitude: 12.9967801,
    longitude: 80.261211,
    sourceUrl:
      "https://www.eazydiner.com/chennai/the-bistrograph-adyar-chennai-690595",
  },
  {
    id: "qua-besant-nagar",
    name: "Qua",
    area: "Besant Nagar",
    description:
      "A Besant Nagar café for coffee, risotto and pizza, open from 8 am to 11 pm.",
    price: "—",
    rating: "4.1",
    reviews: 297,
    image:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=900&q=85",
    tags: ["Coffee date", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Qua, Ground Floor, 4th Main Road, Besant Nagar, Chennai",
    latitude: 13.0008087,
    longitude: 80.270083,
    sourceUrl:
      "https://www.eazydiner.com/chennai/qua-besant-nagar-chennai-703325",
  },
  {
    id: "sway-cafe",
    name: "Sway Cafe by Divine Dine",
    area: "Besant Nagar",
    description:
      "A café on 17th Cross Street with outdoor seating and a mostly Italian and Continental menu.",
    price: "—",
    rating: "4.8",
    reviews: 117,
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900&q=85",
    tags: ["Coffee date", "Desserts", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Sway Cafe by Divine Dine, 34/2 17th Cross Street, Besant Nagar, Chennai",
    latitude: 12.9980638,
    longitude: 80.2686965,
    sourceUrl:
      "https://www.eazydiner.com/chennai/sway-cafe-by-divine-dine-besant-nagar-chennai-702756",
  },
  {
    id: "crafe-tnagar",
    name: "Crafe",
    area: "T. Nagar",
    description:
      "A pet-friendly café beside a pickleball court on Periyar Road, with outdoor seating, a photo booth and free Wi-Fi.",
    price: "—",
    rating: "4.4",
    reviews: 364,
    image:
      "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=900&q=85",
    tags: ["Catch up", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Crafe, 11/4 Periyar Road, Darmapuram, T. Nagar, Chennai",
    latitude: 13.0525745,
    longitude: 80.2359564,
    sourceUrl:
      "https://www.eazydiner.com/chennai/crafe-t-nagar-chennai-699460",
  },
  {
    id: "the-mayflower-velachery",
    name: "The Mayflower",
    area: "Velachery",
    description:
      "The Velachery branch of a Chennai café group known for its old-house look, coffee and gelato.",
    price: "—",
    rating: "4.1",
    reviews: 454,
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&q=85",
    tags: ["Coffee date", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Mayflower, 159/52A Velachery Main Road, Velachery, Chennai",
    latitude: 12.991083,
    longitude: 80.2200242,
    sourceUrl:
      "https://www.eazydiner.com/chennai/the-mayflower-velachery-chennai-702583",
  },
  {
    id: "retro-coffee-velachery",
    name: "Retro Coffee",
    area: "Velachery",
    description:
      "A low-cost coffee stop near Grand Mall, open from 10 am to 10 pm.",
    price: "—",
    rating: "4.4",
    reviews: 236,
    image:
      "https://images.unsplash.com/photo-1524350876685-274059332603?w=900&q=85",
    tags: ["Quick coffee", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Retro Coffee, Grand Arcade, Seetaram Nagar Main Road, Velachery, Chennai",
    latitude: 12.9722231,
    longitude: 80.2207746,
    sourceUrl:
      "https://www.eazydiner.com/chennai/retro-coffee-velachery-chennai-701916",
  },
  {
    id: "third-wave-omr",
    name: "Third Wave Coffee",
    area: "OMR",
    description:
      "Third Wave's café at IndiQube in Perungudi, serving espresso drinks and bar food from 8 am to 11 pm.",
    price: "—",
    rating: "4.7",
    reviews: 51,
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85",
    tags: ["Specialty coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, IndiQube, OMR, Kandanchavadi, Perungudi, Chennai",
    latitude: 12.9678632,
    longitude: 80.2481747,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-omr-chennai",
  },
  {
    id: "oriol-cafe",
    name: "Oriol Cafe",
    area: "OMR",
    description:
      "A first-floor café on the 200 Feet Radial Road in Thoraipakkam for coffee, shakes, bakes and desserts.",
    price: "—",
    rating: "4.8",
    reviews: 156,
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=85",
    tags: ["Catch up", "Desserts", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Oriol Cafe, 1/155A 200 Feet Radial Road, Thoraipakkam, Chennai",
    latitude: 12.9496291,
    longitude: 80.2393935,
    sourceUrl:
      "https://www.eazydiner.com/chennai/oriolcafe-thoraipakkam-chennai-711443",
  },
  {
    id: "crust-and-co",
    name: "Crust & Co",
    area: "ECR",
    description:
      "A pizza and dessert café on Beach Road in Neelankarai, with a garden that looks out to the sea. Pets are welcome.",
    price: "—",
    rating: "4.4",
    reviews: 273,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85",
    tags: ["Catch up", "Desserts", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Crust & Co, 27 Beach Road, Neelankarai, Chennai",
    latitude: 12.9520026,
    longitude: 80.2616746,
    sourceUrl:
      "https://www.eazydiner.com/chennai/crust-co-neelankarai-chennai-707323",
  },
  {
    id: "the-mayflower-palavakkam",
    name: "The Mayflower",
    area: "ECR",
    description:
      "The Palavakkam branch of The Mayflower, serving Continental and Asian food alongside pour-overs and gelato.",
    price: "—",
    rating: "4.2",
    reviews: 1530,
    image:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=900&q=85",
    tags: ["Brunch", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Mayflower, 28 MGR Salai, Palavakkam, Chennai",
    latitude: 12.9577156,
    longitude: 80.2610051,
    sourceUrl:
      "https://www.eazydiner.com/chennai/the-mayflower-palavakkam-chennai-673990",
  },
  {
    id: "the-brew-room",
    name: "The Brew Room",
    area: "Mylapore",
    description:
      "A garden café at The Savera hotel that brews coffee eight different ways. Breakfast is a big part of the menu, and the lawn tables are the ones to ask for.",
    price: "—",
    rating: "4.4",
    reviews: 3499,
    image:
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=900&q=85",
    tags: ["Specialty coffee", "Brunch", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "The Brew Room, The Savera, 146 Dr Radhakrishnan Salai, Mylapore, Chennai 600004",
    latitude: 13.0455286,
    longitude: 80.2609778,
    sourceUrl:
      "https://www.eazydiner.com/chennai/the-brew-room-the-savera-hotel-chennai-683407",
  },
  {
    id: "chamiers-cafe",
    name: "Chamiers Cafe",
    area: "RA Puram",
    description:
      "A café in an old bungalow above the Anokhi shop on Chamiers Road, with floral wallpaper, vintage photographs and filter coffee from 8:30 am.",
    price: "—",
    rating: "4.3",
    reviews: 3353,
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=900&q=85",
    tags: ["Brunch", "Filter coffee", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Chamiers Cafe, 106 Chamiers Road, RA Puram, Chennai",
    latitude: 13.0283629,
    longitude: 80.2502141,
    sourceUrl:
      "https://www.eazydiner.com/chennai/chamiers-cafe-ra-puram-chennai-619775",
  },
  {
    id: "amethyst-cafe",
    name: "Amethyst Cafe",
    area: "Royapettah",
    description:
      "A garden café in a converted granary on Whites Road, sharing the grounds with a clothes shop and a florist. Kiran Rao started it in 2000.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=900&q=85",
    tags: ["Coffee date", "Brunch", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Amethyst, Whites Road, Royapettah, Chennai",
    latitude: 13.057334,
    longitude: 80.259754,
    sourceUrl:
      "https://www.eazydiner.com/chennai/amethyst-cafe-royapettah-chennai-619774",
  },
  {
    id: "writers-cafe",
    name: "Writer's Cafe",
    area: "Royapettah",
    description:
      "A calm, book-lined café on Peters Road where visits help fund a social cause. The menu covers coffee, bakes and European mains.",
    price: "—",
    rating: "4.6",
    reviews: 222,
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=85",
    tags: ["Work & study", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: true,
    outdoor: false,
    mapsQuery:
      "Writer's Cafe, 98 Peters Road, Gopalapuram, Chennai",
    latitude: 13.0542899,
    longitude: 80.2573889,
    sourceUrl:
      "https://www.eazydiner.com/chennai/writers-cafe-royapettah-chennai-653035",
  },
  {
    id: "cafe-manana",
    name: "Café Manana",
    area: "Anna Nagar",
    description:
      "Coffee and Italian plates on 21st Street in L Block, listed as a good spot to work from. Opens at 11 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=85",
    tags: ["Work & study", "Brunch"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Café Manana, 38, 21st St, L Block, Annanagar East, Chennai, Anna Nagar East",
    latitude: 13.0911152,
    longitude: 80.2247835,
    sourceUrl:
      "https://www.district.in/dining/chennai/cafe-manana-1-anna-nagar-east",
  },
  {
    id: "india-brew-house",
    name: "India Brew House",
    area: "Anna Nagar",
    description:
      "A 6th Main Road café for coffee, sandwiches, wraps and pasta, with Wi-Fi. Opens at 10:30 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?w=900&q=85",
    tags: ["Catch up", "Coffee date"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "India Brew House, New R/12, Old Plot 3886, 6th Main Road, Anna Nagar East, Chennai",
    latitude: 13.0920943,
    longitude: 80.2133955,
    sourceUrl:
      "https://www.district.in/dining/chennai/india-brew-house-anna-nagar-east",
  },
  {
    id: "the-mayflower-anna-nagar",
    name: "The Mayflower",
    area: "Anna Nagar",
    description:
      "The Anna Nagar branch of the Chennai café group. It has Wi-Fi and hosts open mic sessions.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=900&q=85",
    tags: ["Coffee date", "Brunch"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Mayflower, 9J, 6Th Ave, S Block, Anna Nagar East, Chennai",
    latitude: 13.092099,
    longitude: 80.219162,
    sourceUrl:
      "https://www.district.in/dining/chennai/the-mayflower-anna-nagar-east",
  },
  {
    id: "cafe-arabica",
    name: "Cafe Arabica",
    area: "Anna Nagar",
    description:
      "Desserts and Continental food on 3rd Avenue, open 9 am to 11 pm, with Wi-Fi and seats outside.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=900&q=85",
    tags: ["Desserts", "Work & study", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Cafe Arabica, 4, E Block, 3rd Avenue, Anna Nagar East, Chennai",
    latitude: 13.0874124,
    longitude: 80.2183213,
    sourceUrl:
      "https://www.district.in/dining/chennai/cafe-arabica-anna-nagar-east",
  },
  {
    id: "ciclo-anna-nagar",
    name: "Ciclo Cafe",
    area: "Anna Nagar",
    description:
      "The First Avenue branch of Chennai's cycling-themed café. Pets are welcome and it opens at 8 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=900&q=85",
    tags: ["Brunch", "Catch up"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Ciclo Cafe, C-56, 1st Floor, Near Chintamani, First Avenue, Anna Nagar East, Chennai",
    latitude: 13.084487,
    longitude: 80.224466,
    sourceUrl:
      "https://www.district.in/dining/chennai/ciclo-cafe-anna-nagar-east",
  },
  {
    id: "grounded-cafe",
    name: "Grounded Cafe by The Hawk",
    area: "Anna Nagar",
    description:
      "Italian food and coffee from 8 am to 2 am, with outdoor seating and live entertainment.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900&q=85",
    tags: ["Catch up", "Coffee date", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Grounded Cafe by The Hawk, 8, 1st St, Block M, Block F, Anna Nagar East, Chennai",
    latitude: 13.0875145,
    longitude: 80.2212802,
    sourceUrl:
      "https://www.district.in/dining/chennai/grounded-cafe-by-the-hawk-anna-nagar-east",
  },
  {
    id: "double-quotes-anna-nagar",
    name: "Double Quotes Coffee Space",
    area: "Anna Nagar",
    description:
      "A Q Block coffee shop on 4th Main Road, open from 9:45 am until 11:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1502462041640-b3d7e50d0662?w=900&q=85",
    tags: ["Coffee date", "Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Double Quotes Coffee Space, 88, Q Block, 4th Main Rd, Block Q, Anna Nagar, Chennai",
    latitude: 13.0905046,
    longitude: 80.215846,
    sourceUrl:
      "https://www.eazydiner.com/chennai/double-quotes-coffee-space-anna-nagar-east-chennai-714315",
  },
  {
    id: "red-sky-cafe",
    name: "Red Sky Cafe",
    area: "Anna Nagar",
    description:
      "A fourth-floor café by the Anna Nagar Roundtana with outdoor seating, open noon to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900&q=85",
    tags: ["Catch up", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Red Sky Cafe, 4th Floor, A13, 2nd Avenue, Roundtana, Anna Nagar East, Chennai",
    latitude: 13.0844064,
    longitude: 80.2181819,
    sourceUrl:
      "https://www.eazydiner.com/chennai/red-sky-cafe-anna-nagar-east-chennai-697219",
  },
  {
    id: "third-wave-kilpauk",
    name: "Third Wave Coffee",
    area: "Kilpauk",
    description:
      "Third Wave's Balfour Road café, open 8 am to 11 pm for espresso drinks and bar food.",
    price: "—",
    rating: "4.3",
    reviews: 391,
    image:
      "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=900&q=85",
    tags: ["Specialty coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, 20 Balfour Road, Kilpauk, Chennai 600010",
    latitude: 13.0826211,
    longitude: 80.2440013,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-kilpauk-chennai",
  },
  {
    id: "the-entrance-cafe",
    name: "The Entrance Cafe",
    area: "Kilpauk",
    description:
      "A Taylors Road café with rooftop and cabana seating, a private dining room and Wi-Fi. Opens at 8:30 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=900&q=85",
    tags: ["Coffee date", "Catch up", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "The Entrance Cafe, 4, 63, Taylors Road, Kilpauk, Chennai",
    latitude: 13.0831343,
    longitude: 80.2385066,
    sourceUrl:
      "https://www.district.in/dining/chennai/the-entrance-cafe-kilpauk",
  },
  {
    id: "the-cozy-nook",
    name: "The Cozy Nook",
    area: "Kilpauk",
    description:
      "Coffee, desserts and a wide menu on Barnaby Road, with booth seating and Wi-Fi. Opens at 12:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1463797221720-6b07e6426c24?w=900&q=85",
    tags: ["Cosy", "Work & study", "Desserts"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Cozy Nook, Old 5, New 11, Ward 103, Barnaby Road, Kilpauk, Chennai",
    latitude: 13.080722,
    longitude: 80.2483292,
    sourceUrl:
      "https://www.district.in/dining/chennai/the-cozy-nook-1-kilpauk",
  },
  {
    id: "double-quotes-kilpauk",
    name: "Double Quotes Coffee Space",
    area: "Kilpauk",
    description:
      "The first-floor Ormes Road branch of Double Quotes, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=900&q=85",
    tags: ["Coffee date", "Specialty coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Double Quotes Coffee Space, 1st Floor, 55, Ormes Road, Sylvan Lodge Colony, Kilpauk, Chennai",
    latitude: 13.08173,
    longitude: 80.24744,
    sourceUrl:
      "https://www.district.in/dining/chennai/double-quotes-coffee-space-dq-coffee-kilpauk",
  },
  {
    id: "brewniverse",
    name: "Brewniverse",
    area: "Kilpauk",
    description:
      "A café near Taylors Road serving coffee and fast food from 9 am to midnight.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=900&q=85",
    tags: ["Catch up", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Brewniverse, T V Amman Kovil Street, Taylors Rd, Telecom Quarters, Kilpauk, Chennai",
    latitude: 13.0781221,
    longitude: 80.237448,
    sourceUrl:
      "https://www.eazydiner.com/chennai/brewniverse-kilpauk-chennai-706650",
  },
  {
    id: "hundreds-bistro",
    name: "Hundreds Bistro",
    area: "Kilpauk",
    description:
      "A Harrington Road bistro in Chetpet for coffee, Italian and Continental food, open 11 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85",
    tags: ["Brunch", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Hundreds Bistro, 105, Harrington Rd, opposite Shoppers Stop, Chetpet, Chennai, Tamil Nadu",
    latitude: 13.0695045,
    longitude: 80.2413995,
    sourceUrl:
      "https://www.eazydiner.com/chennai/hundreds-bistro-chetpet-chennai-700705",
  },
  {
    id: "madras-blend-brews",
    name: "Madras Blend & Brews",
    area: "Kilpauk",
    description:
      "A café on Gangadeeshwar Koil Street in Purasawalkam, open from noon to 11:45 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1572119865084-43c285814d63?w=900&q=85",
    tags: ["Catch up", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Madras Blend & Brews, 33, Gangadeeshwar Koil St, Purasaiwakkam, Purasavakkam, Chennai",
    latitude: 13.0844222,
    longitude: 80.2546395,
    sourceUrl:
      "https://www.district.in/dining/chennai/madras-blend-brews-purasavakkam",
  },
  {
    id: "seven-bean-coffee",
    name: "7 Bean Coffee",
    area: "Egmore",
    description:
      "A ground-floor coffee shop at Embassy Tower on Red Cross Road, open 10 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=85",
    tags: ["Quick coffee", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "7 Bean Coffee, No.55/2, Ground Floor, Embassy Tower, Red Cross Rd, Egmore, Chennai",
    latitude: 13.0679419,
    longitude: 80.2581941,
    sourceUrl:
      "https://www.eazydiner.com/chennai/7-bean-coffee-egmore-chennai-698104",
  },
  {
    id: "umber-coffee",
    name: "Umber Coffee",
    area: "Egmore",
    description:
      "A vegetarian coffee shop at Sindur Plaza, open 10 am to 8 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1522992319-0365e5f11656?w=900&q=85",
    tags: ["Specialty coffee", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Umber Coffee, No-6, Sindur Plaza, Egmore, Chennai",
    latitude: 13.0672199,
    longitude: 80.2593705,
    sourceUrl:
      "https://www.eazydiner.com/chennai/umber-coffee-egmore-chennai-701470",
  },
  {
    id: "high-on-coffee",
    name: "High On Coffee",
    area: "Egmore",
    description:
      "A Red Cross Road café opposite the Red Cross Society, open from 11 am to 10:35 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=900&q=85",
    tags: ["Quick coffee", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "High On Coffee, 37, Red Cross Rd, opposite Red cross society, Egmore, Chennai",
    latitude: 13.0671614,
    longitude: 80.2597081,
    sourceUrl:
      "https://www.eazydiner.com/chennai/high-on-coffee-hoc-egmore-chennai-714163",
  },
  {
    id: "writers-cafe-egmore",
    name: "Writer's Cafe",
    area: "Egmore",
    description:
      "The Egmore branch of Writer's Cafe, near Dr PV Cherian Crescent. Open 11 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1534432182912-63863115e106?w=900&q=85",
    tags: ["Work & study", "Bakery"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Writer's Cafe, No. 55/22, Dr Dr PV Cherian, Crescent Salai, Egmore, Chennai",
    latitude: 13.0647152,
    longitude: 80.2582893,
    sourceUrl:
      "https://www.eazydiner.com/chennai/writers-cafe-egmore-chennai-662796",
  },
  {
    id: "brews-beyond-nungambakkam",
    name: "Brews & Beyond",
    area: "Nungambakkam",
    description:
      "Coffee on Uthamar Gandhi Road with Wi-Fi and room to work, open 10 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85",
    tags: ["Specialty coffee", "Work & study"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Brews & Beyond, 99/16, Uthamar Mahatma Gandhi, Nungambakkam, Chennai",
    latitude: 13.0629294,
    longitude: 80.2443469,
    sourceUrl:
      "https://www.district.in/dining/chennai/brews-beyond-nungambakkam",
  },
  {
    id: "cinnamon-house",
    name: "Cinnamon House",
    area: "Nungambakkam",
    description:
      "A College Road bakery café with sandwiches, desserts and coffee from 9 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=900&q=85",
    tags: ["Bakery", "Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cinnamon House, 44, College Road, Subba Road Avenue, Nungambakkam, Chennai",
    latitude: 13.0670448,
    longitude: 80.2461922,
    sourceUrl:
      "https://www.district.in/dining/chennai/cinnamon-house-nungambakkam",
  },
  {
    id: "van-dough",
    name: "Van Dough",
    area: "Nungambakkam",
    description:
      "A pizzeria and café over two floors on College Road, with vegan options and tables outside.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85",
    tags: ["Catch up", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Van Dough, 24, Ground floor And 1st floor, College Road, Nungambakkam, Chennai",
    latitude: 13.0667574,
    longitude: 80.2456022,
    sourceUrl:
      "https://www.district.in/dining/chennai/van-dough-nungambakkam",
  },
  {
    id: "lafayette-mug-cakes",
    name: "Lafayette by Mug Cakes",
    area: "Nungambakkam",
    description:
      "The Mug Cakes café on Kothari Road, with outdoor seating, Wi-Fi and a private dining room.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=900&q=85",
    tags: ["Desserts", "Coffee date", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Lafayette by Mug Cakes, 43, Kothari Road, Nungambakkam, Chennai",
    latitude: 13.0615348,
    longitude: 80.2389599,
    sourceUrl:
      "https://www.district.in/dining/chennai/lafayette-by-mug-cakes-nungambakkam",
  },
  {
    id: "crisp-cafe",
    name: "Crisp Café by Cakewalk",
    area: "Nungambakkam",
    description:
      "Cakewalk's café opposite the Sterling Club, with Wi-Fi and a private dining room. Opens at noon.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=900&q=85",
    tags: ["Desserts", "Work & study"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Crisp Café by Cakewalk, 1, Sterling Road, Opposite Sterling Club, Nungambakkam, Chennai",
    latitude: 13.0649824,
    longitude: 80.2391403,
    sourceUrl:
      "https://www.district.in/dining/chennai/crisp-caf%C3%A9-by-cakewalk-est-1990-nungambakkam",
  },
  {
    id: "filli-nungambakkam",
    name: "FiLLi Cafe",
    area: "Nungambakkam",
    description:
      "The Khader Nawaz Khan Road branch of the Dubai tea chain, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1525480122447-64809d765ec4?w=900&q=85",
    tags: ["Tea", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "FiLLi Cafe, Filli Cafe, Khader Nawaz Khan Rd, Thousand Lights West, Nungambakkam, Chennai",
    latitude: 13.0611465,
    longitude: 80.2508808,
    sourceUrl:
      "https://www.eazydiner.com/chennai/filli-cafe-nungambakkam-nungambakkam-chennai-714698",
  },
  {
    id: "cafe-de-paris",
    name: "Cafe De Paris",
    area: "Alwarpet",
    description:
      "A Cenotaph Road café with indoor, outdoor and cabana seating, open noon to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=900&q=85",
    tags: ["Coffee date", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Cafe De Paris, 24, Cenotaph Road, Alwarpet, Chennai",
    latitude: 13.0318178,
    longitude: 80.2454688,
    sourceUrl:
      "https://www.district.in/dining/chennai/cafe-de-paris-alwarpet",
  },
  {
    id: "bask",
    name: "Bask, by Coffee?",
    area: "Alwarpet",
    description:
      "A second address from the people behind Coffee?, on Kasturi Rangan Road. Outdoor seating, open from 8 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1500353391678-d7b57979d6d2?w=900&q=85",
    tags: ["Specialty coffee", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Bask, by Coffee?, 11/6, Kasturi Rangan Rd, Kasturi Estate, Teynampet, Chennai",
    latitude: 13.0426764,
    longitude: 80.2562895,
    sourceUrl:
      "https://www.district.in/dining/chennai/bask-by-coffee-teynampet",
  },
  {
    id: "davrah-coffee",
    name: "Davrah Coffee",
    area: "Alwarpet",
    description:
      "A vegetarian, pet-friendly coffee and bake shop off TTK Road. It opens at 7 am and closes for an hour at 1 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1518057111178-44a106bad636?w=900&q=85",
    tags: ["Filter coffee", "Bakery", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Davrah Coffee, 18, 1st Cross Street, TT Krishnamachari Rd, Cooperative Colony, Alwarpet, Chennai",
    latitude: 13.0327087,
    longitude: 80.2510645,
    sourceUrl:
      "https://www.eazydiner.com/chennai/davrah-coffee-alwarpet-chennai-706110",
  },
  {
    id: "the-board-room",
    name: "The Board Room",
    area: "Mylapore",
    description:
      "A board game café on Bheema Sena Garden Street with books to read too. Open 11 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=900&q=85",
    tags: ["Games", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "The Board Room, 3, Bheema Sena Garden Street, Sullivan Garden, Mylapore, Chennai",
    latitude: 13.0426088,
    longitude: 80.267729,
    sourceUrl:
      "https://www.district.in/dining/chennai/the-board-room-mylapore",
  },
  {
    id: "krafted-coffee",
    name: "Krafted Coffee",
    area: "Mylapore",
    description:
      "A coffee shop off Dr Radhakrishnan Salai, open 9:30 am to 9:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1493925410384-84f842e616fb?w=900&q=85",
    tags: ["Specialty coffee", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Krafted Coffee, 8/17 8th Street, Dr Radha Krishnan Salai, Mylapore, Chennai",
    latitude: 13.0458868,
    longitude: 80.2699971,
    sourceUrl:
      "https://www.eazydiner.com/chennai/krafted-coffee-mylapore-chennai-699905",
  },
  {
    id: "starbucks-mylapore",
    name: "Starbucks",
    area: "Mylapore",
    description:
      "A ground-floor Starbucks on Dr Radhakrishnan Salai, open 8 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1507914372368-b2b085b925a1?w=900&q=85",
    tags: ["Quick coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Starbucks, 2, Ground Floor, 9th Street, Dr Radha Krishnan Salai, Kailasapuram, Mylapore, Chennai",
    latitude: 13.0437684,
    longitude: 80.2732538,
    sourceUrl:
      "https://www.district.in/dining/chennai/starbucks-coffee-mylapore",
  },
  {
    id: "third-wave-express-avenue",
    name: "Third Wave Coffee",
    area: "Royapettah",
    description:
      "Third Wave's café on the second floor of Express Avenue mall, open 10 am to 10 pm.",
    price: "—",
    rating: "4.0",
    reviews: 180,
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85",
    tags: ["Specialty coffee", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, S-229, 2nd Floor, Express Avenue Mall, Royapettah, Chennai 600014",
    latitude: 13.0587728,
    longitude: 80.2641534,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-express-avenue-mall-chennai",
  },
  {
    id: "cafe-noci",
    name: "Cafe Noci",
    area: "Royapettah",
    description:
      "A café by Gate 1 of Express Avenue with outdoor seating, pizza and Continental food from 8 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900&q=85",
    tags: ["Brunch", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Cafe Noci, Gate No.1, Express Avenue Mall, 49/50, Whites Rd, Express Estate, Royapettah, Chennai",
    latitude: 13.0581879,
    longitude: 80.2640712,
    sourceUrl:
      "https://www.eazydiner.com/chennai/cafe-noci-royapettah-chennai-703866",
  },
  {
    id: "brews-beyond-besant",
    name: "Brews & Beyond",
    area: "Besant Nagar",
    description:
      "A third-floor café on 7th Avenue with a rooftop, open noon to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1494314671902-399b18174975?w=900&q=85",
    tags: ["Coffee date", "Work & study", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Brews & Beyond, 55/16, 3rd Floor, 7th Avenue, Annai Velankanni Road, Besant Nagar, Chennai",
    latitude: 12.9955697,
    longitude: 80.2687863,
    sourceUrl:
      "https://www.district.in/dining/chennai/brews-beyond-besant-nagar",
  },
  {
    id: "tummy-tales",
    name: "Tummy Tales",
    area: "Besant Nagar",
    description:
      "Coffee, desserts and Continental food on 5th Avenue, with outdoor seating and Wi-Fi. Opens at 1 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=85",
    tags: ["Desserts", "Catch up", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Tummy Tales, 22, Ground Floor, 5th Avenue, Besant Nagar, Chennai",
    latitude: 13.0029988,
    longitude: 80.27172,
    sourceUrl:
      "https://www.district.in/dining/chennai/tummy-tales-besant-nagar",
  },
  {
    id: "atte-glocal-cafe",
    name: "ATTE Glocal Cafe",
    area: "Besant Nagar",
    description:
      "A pet-friendly 4th Main Road café that also hosts live music. Open noon to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=900&q=85",
    tags: ["Catch up", "Brunch"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "ATTE Glocal Cafe, R Block, M-8 1/4, 4th Main Road, Besant Nagar, Chennai 600090",
    latitude: 13.0008575,
    longitude: 80.27037,
    sourceUrl:
      "https://www.eazydiner.com/chennai/atte-glocal-cafe-besant-nagar-chennai-666269",
  },
  {
    id: "ubasti-cat-cafe",
    name: "Ubasti Cat Cafe",
    area: "Besant Nagar",
    description:
      "A cat café on Annai Velankanni Road, open noon to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=900&q=85",
    tags: ["Catch up", "Cosy"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Ubasti Cat Cafe, 23 Plot No – T, Door No:, 46 A, Annai Velankanni Road, Besant Nagar, Chennai.",
    latitude: 12.9955443,
    longitude: 80.2646622,
    sourceUrl:
      "https://www.eazydiner.com/chennai/ubasti-cat-cafe-besant-nagar-chennai-719853",
  },
  {
    id: "the-old-potion-house",
    name: "The Old Potion House",
    area: "Adyar",
    description:
      "A Shastri Nagar café with board games, outdoor seating, Wi-Fi and European mains. Opens at 12:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1560053608-13721e0d69e8?w=900&q=85",
    tags: ["Coffee date", "Games", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "The Old Potion House, 3, 1st Avenue, Shastri Nagar, Adyar, Chennai",
    latitude: 13.0008352,
    longitude: 80.2622211,
    sourceUrl:
      "https://www.district.in/dining/chennai/the-old-potion-house-adyar",
  },
  {
    id: "jcs-cafe",
    name: "JC's Cafe",
    area: "Adyar",
    description:
      "An Indira Nagar café for pasta, pizza, sandwiches and coffee, open 9 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&q=85",
    tags: ["Catch up", "Brunch"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "JC's Cafe, 5, 9Th Cross St, Indira Nagar, Adyar, Chennai",
    latitude: 12.997241,
    longitude: 80.2512981,
    sourceUrl:
      "https://www.district.in/dining/chennai/jcs-cafe-adyar",
  },
  {
    id: "seeds-lifestyle",
    name: "Seeds Lifestyle",
    area: "Adyar",
    description:
      "A vegetarian café on 11th Cross Road with salads, wraps and a shelf of books. Outdoor seating too.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=900&q=85",
    tags: ["Brunch", "Work & study", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Seeds Lifestyle, 9, Indira Nagar, 11th Cross Road, Adyar, Chennai",
    latitude: 12.996064,
    longitude: 80.2514,
    sourceUrl:
      "https://www.district.in/dining/chennai/seeds-lifestyle-adyar",
  },
  {
    id: "ciclo-kotturpuram",
    name: "Ciclo Cafe",
    area: "Adyar",
    description:
      "The cycling-themed café on Gandhi Mandapam Road in Kotturpuram, open 8 am to midnight.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1505275350441-83dcda8eeef5?w=900&q=85",
    tags: ["Brunch", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Ciclo Cafe, 47 Gandhi Mandapam Road, Kotturpuram, Chennai",
    latitude: 13.0222751,
    longitude: 80.2419348,
    sourceUrl:
      "https://www.eazydiner.com/chennai/ciclo-cafe-kotturpuram-chennai-643262",
  },
  {
    id: "mearth-cafe",
    name: "Mearth Cafe",
    area: "RA Puram",
    description:
      "A 2nd Main Road café with vegan dishes on the menu, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
    tags: ["Brunch", "Coffee date"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Mearth Cafe, 58, 2nd Main Road, Trustpakkam, RA Puram, Chennai",
    latitude: 13.027235,
    longitude: 80.258826,
    sourceUrl:
      "https://www.eazydiner.com/chennai/mearth-cafe-ra-puram-chennai-673869",
  },
  {
    id: "mokchi-cafe",
    name: "Mokchi Cafe",
    area: "Velachery",
    description:
      "Desserts, ice cream, salads and Asian plates on Bazaar Road in Madipakkam, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=900&q=85",
    tags: ["Desserts", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Mokchi Cafe, 28, Bazaar Main Rd, Srinivasa Nagar, Sastri Nagar, Madipakkam, Chennai, Tamil Nadu",
    latitude: 12.9652931,
    longitude: 80.2076844,
    sourceUrl:
      "https://www.eazydiner.com/chennai/mokchi-cafe-madipakkam-chennai-691712",
  },
  {
    id: "retake-cafe",
    name: "Retake Cafe",
    area: "Velachery",
    description:
      "A first-floor café in Pallikaranai for coffee, pasta and desserts, open 11 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&q=85",
    tags: ["Desserts", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Retake Cafe, GS 1 216A, Ward - 189, 1st Floor, Kamakoti Nagar, 1st Main Road, Pallikaranai, Chennai",
    latitude: 12.9418402,
    longitude: 80.2107859,
    sourceUrl:
      "https://www.district.in/dining/chennai/retake-cafe-pallikaranai",
  },
  {
    id: "third-wave-palladium",
    name: "Third Wave Coffee",
    area: "Velachery",
    description:
      "Third Wave's café inside Palladium at Phoenix Marketcity, open 10 am to 10 pm.",
    price: "—",
    rating: "4.5",
    reviews: 317,
    image:
      "https://images.unsplash.com/photo-1587080413959-06b859fb107d?w=900&q=85",
    tags: ["Specialty coffee", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, Palladium, Velachery Main Road, Velachery, Chennai 600042",
    latitude: 12.9928377,
    longitude: 80.2182057,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-phoenix-mall-chennai",
  },
  {
    id: "11-o-cafe",
    name: "11 O'Cafe",
    area: "OMR",
    description:
      "A Kandanchavadi café with outdoor seating and room to work, open 10 am to 9:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1485182708500-e8f1f318ba72?w=900&q=85",
    tags: ["Work & study", "Catch up", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "11 O'Cafe, 390, OMR, 1st Main Road, nehru Nagar, Kandanchavadi, Perungudi, Chennai",
    latitude: 12.9732807,
    longitude: 80.2500978,
    sourceUrl:
      "https://www.district.in/dining/chennai/11-o-cafe-perungudi",
  },
  {
    id: "play-bae-thoraipakkam",
    name: "Play Bae Café",
    area: "OMR",
    description:
      "The Thoraipakkam branch of Play Bae, with booth seating and Wi-Fi. Open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=900&q=85",
    tags: ["Catch up", "Work & study"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Play Bae Café, 48/49, Sai Nagar, 1st Main Road, Thuraipakkam, Chennai",
    latitude: 12.9505909,
    longitude: 80.236587,
    sourceUrl:
      "https://www.district.in/dining/chennai/play-bae-cafe-thuraipakkam",
  },
  {
    id: "cloud-burst",
    name: "Cloud Burst",
    area: "OMR",
    description:
      "A café opposite Sathyabama University for pizza, pasta and seafood, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=900&q=85",
    tags: ["Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cloud Burst, No-3/85, o m r, East Coast Rd, opposite SATHYABAMA UNIVERSITY, opposite Tata showroom, Semmancheri, Chennai, Tamil Nadu",
    latitude: 12.873868,
    longitude: 80.226896,
    sourceUrl:
      "https://www.eazydiner.com/chennai/cloud-burst-semmancheri-chennai-693289",
  },
  {
    id: "ciclo-ecr",
    name: "Ciclo Cafe",
    area: "ECR",
    description:
      "The ECR branch of Ciclo, down in Uthandi. Open 11 am to midnight.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=85",
    tags: ["Catch up", "Brunch"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Ciclo Cafe, 17 Uthandi, East Coast Road, Chennai",
    latitude: 12.8628772,
    longitude: 80.2417153,
    sourceUrl:
      "https://www.eazydiner.com/chennai/ciclo-cafe-east-coast-road-ecr-chennai-706589",
  },
  {
    id: "starbucks-palavakkam",
    name: "Starbucks",
    area: "ECR",
    description:
      "A ground-floor Starbucks on East Coast Road with Wi-Fi, open 7:30 am to 10:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1504630083234-14187a9df0f5?w=900&q=85",
    tags: ["Quick coffee", "Work & study"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Starbucks, 4, 3/620, C4, Ground Floor, Amara Ananta, East Coast Road, Palavakkam, Chennai",
    latitude: 12.959093,
    longitude: 80.255434,
    sourceUrl:
      "https://www.district.in/dining/chennai/starbucks-coffee-palavakkam",
  },
  {
    id: "tryst-cafe",
    name: "Tryst Cafe",
    area: "ECR",
    description:
      "A garden café at Gatsby Village in Neelankarai. Pets are welcome, there is Wi-Fi, and it opens at 9:30 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=85",
    tags: ["Brunch", "Coffee date", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Tryst Cafe, 4/359, Gatsby Village, East Coast Road, Neelangarai, Chennai",
    latitude: 12.9455588,
    longitude: 80.2539438,
    sourceUrl:
      "https://www.district.in/dining/chennai/tryst-cafe-neelangarai",
  },
  {
    id: "third-wave-ashok-nagar",
    name: "Third Wave Coffee",
    area: "Ashok Nagar",
    description:
      "Third Wave's 4th Avenue café, open 8 am to 11 pm for espresso drinks and bar food.",
    price: "—",
    rating: "4.4",
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=85",
    tags: ["Specialty coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, 70/1 4th Avenue, Ashok Nagar, Chennai 600083",
    latitude: 13.0407027,
    longitude: 80.215479,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-ashok-nagar-chennai",
  },
  {
    id: "filli-ashok-nagar",
    name: "FiLLi Cafe",
    area: "Ashok Nagar",
    description:
      "The Dubai tea chain's 4th Avenue branch, open 8 am to 10:45 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=900&q=85",
    tags: ["Tea", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "FiLLi Cafe, 88A/2&3, 4th Avenue, Ashok Nagar, Chennai",
    latitude: 13.039239,
    longitude: 80.214191,
    sourceUrl:
      "https://www.district.in/dining/chennai/filli-cafe-ashok-nagar",
  },
  {
    id: "super-munch-cafe",
    name: "Super Munch Cafe",
    area: "Ashok Nagar",
    description:
      "A 7th Avenue café serving Continental and Indo-Chinese food from noon to 9:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=900&q=85",
    tags: ["Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Super Munch Cafe, 53, 7th Ave, Sarvamangala Colony, Manthope Colony, Ashok Nagar, Chennai.",
    latitude: 13.0358506,
    longitude: 80.2163456,
    sourceUrl:
      "https://www.eazydiner.com/chennai/super-munch-cafe-ashok-nagar-chennai-715384",
  },
  {
    id: "cafe-of-tales",
    name: "Cafe of Tales",
    area: "Ashok Nagar",
    description:
      "A vegetarian café on PT Rajan Road by The Bunny and The Bee, open 1 pm to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=85",
    tags: ["Desserts", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cafe of Tales, 9, PT Rajan Road, Sector 13, Ashok Nagar, Chennai",
    latitude: 13.0440614,
    longitude: 80.2096868,
    sourceUrl:
      "https://www.eazydiner.com/chennai/cafe-of-tales-ashok-nagar-chennai-694993",
  },
  {
    id: "waf-bites-kk-nagar",
    name: "Waf Bites",
    area: "Ashok Nagar",
    description:
      "A first-floor waffle and dessert café on Munusamy Salai in KK Nagar, open 10 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=900&q=85",
    tags: ["Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Waf Bites, 1063, 1st Floor, Munusamy Salai, K.K. Nagar, Chennai",
    latitude: 13.0402008,
    longitude: 80.1930373,
    sourceUrl:
      "https://www.eazydiner.com/chennai/waf-bites-kk-nagar-chennai-683605",
  },
  {
    id: "third-wave-kathipara",
    name: "Third Wave Coffee",
    area: "Guindy",
    description:
      "A 24-hour Third Wave at Urban Square, under the Kathipara flyover.",
    price: "—",
    rating: "4.5",
    reviews: 495,
    image:
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=900&q=85",
    tags: ["Specialty coffee", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Third Wave Coffee, Kathipara Urban Square, Guindy, Chennai",
    latitude: 13.0079074,
    longitude: 80.2040605,
    sourceUrl:
      "https://stores.thirdwavecoffeeroasters.com/store-pages/third-wave-coffee-kathipara-chennai",
  },
  {
    id: "nibble-nest-cafe",
    name: "Nibble Nest Cafe",
    area: "Guindy",
    description:
      "A bakery café on South Mada Street in Saidapet, open 8 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=900&q=85",
    tags: ["Bakery", "Quick coffee"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Nibble Nest Cafe, 18, S Mada St, Srinagar Colony, Saidapet, Chennai",
    latitude: 13.0129056,
    longitude: 80.229844,
    sourceUrl:
      "https://www.eazydiner.com/chennai/nibble-nest-cafe-saidapet-chennai-710039",
  },
  {
    id: "starbucks-porur",
    name: "Starbucks",
    area: "Porur",
    description:
      "A ground-floor Starbucks at Commerzone on Mount Poonamallee Road, open 8 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=900&q=85",
    tags: ["Quick coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Starbucks, Ground Floor, Tower A, Commerzone, Mount Poonamallee Rd, Porur, Chennai",
    latitude: 13.0293324,
    longitude: 80.1675148,
    sourceUrl:
      "https://www.district.in/dining/chennai/starbucks-coffee-porur",
  },
  {
    id: "studio-cafe",
    name: "Studio Cafe",
    area: "Porur",
    description:
      "A Mugalivakkam café with neon lighting, desserts, Wi-Fi and outdoor seating. Open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=900&q=85",
    tags: ["Desserts", "Catch up", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Studio Cafe, 2nd Main Rd, near Sabari Nagar, Sabari Nagar Extension, Mugalivakkam, Porur, Chennai",
    latitude: 13.0252541,
    longitude: 80.168725,
    sourceUrl:
      "https://www.district.in/dining/chennai/studio-cafe-porur",
  },
  {
    id: "takkt-southern-cafe",
    name: "Takkt Southern Cafe",
    area: "Porur",
    description:
      "A pet-friendly café in Vanagaram with outdoor seating, desserts and coffee. Open 10:30 am to 10:30 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=85",
    tags: ["Catch up", "Desserts", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Takkt Southern Cafe, 98/99, Vanagaram-Ambattur Rd, Rajankuppam, Vanagaram, Chennai",
    latitude: 13.0652881,
    longitude: 80.1520386,
    sourceUrl:
      "https://www.eazydiner.com/chennai/takkt-southern-cafe-maduravoyal-chennai-704278",
  },
  {
    id: "cafe-by-cassette",
    name: "Cafe by Cassette",
    area: "Porur",
    description:
      "Coffee and Italian food on Poonamallee High Road, with booths and Wi-Fi. Pets are welcome.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=900&q=85",
    tags: ["Coffee date", "Work & study"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Cafe by Cassette, G2, Poojaa Diamond Anandam, Poonamalle High Road, Near Kotak Mahindra Bank, Poonamalle, Chennai",
    latitude: 13.0457235,
    longitude: 80.1188211,
    sourceUrl:
      "https://www.district.in/dining/chennai/cafe-by-cassette-poonamalle",
  },
  {
    id: "meeple-cafe",
    name: "Meeple Café",
    area: "Mogappair",
    description:
      "A board game café in Mohanram Nagar, open 3 pm to 10 pm, with books on the shelves.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=900&q=85",
    tags: ["Games", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Meeple Café, 162, Mohanram Nagar, Mogappair, Tamil Nadu, Chennai",
    latitude: 13.0849991,
    longitude: 80.1772595,
    sourceUrl:
      "https://www.district.in/dining/chennai/meeple-cafe-mogappair",
  },
  {
    id: "waf-bites-mogappair",
    name: "Waf Bites",
    area: "Mogappair",
    description:
      "The Mogappair branch of the waffle and dessert café, on Bharathi Street. Open 10 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=900&q=85",
    tags: ["Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Waf Bites, 369, Rk Illam, Bharathi Street, Vgp Nagar, Mogappair, Chennai",
    latitude: 13.0854465,
    longitude: 80.1749167,
    sourceUrl:
      "https://www.eazydiner.com/chennai/waf-bites-mogappair-chennai-683606",
  },
  {
    id: "pirate-cafe-1001",
    name: "Pirate Cafe 1001",
    area: "Mogappair",
    description:
      "Pizza, momos, shakes and desserts in Maduravoyal, open 11 am to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=900&q=85",
    tags: ["Desserts", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Pirate Cafe 1001, 126, Varalakshmi Nagar, Sentamil Nagar, Maduravoyal, Chennai",
    latitude: 13.0675273,
    longitude: 80.1785268,
    sourceUrl:
      "https://www.eazydiner.com/chennai/pirate-cafe-1001-maduravoyal-chennai-707515",
  },
  {
    id: "latte-kitchen",
    name: "Latte Kitchen",
    area: "Perambur",
    description:
      "A Perambur High Road kitchen for desserts, shakes, pizza and pasta. It closes mid-afternoon and reopens from 7 pm to 2 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&q=85",
    tags: ["Desserts", "Catch up"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Latte Kitchen, New Door No.164, Old, No.77/9, Perambur High Rd, opposite SBI Bank, Shanthi Nagar, Jamalia Nagar, Jamalia, Chennai",
    latitude: 13.106233,
    longitude: 80.249548,
    sourceUrl:
      "https://www.eazydiner.com/chennai/latte-kitchen-perambur-chennai-699545",
  },
  {
    id: "makers-of-milkshakes",
    name: "Makers of Milkshakes",
    area: "Perambur",
    description:
      "A milkshake bar on 70 Feet Road in Periyar Nagar, open 11 am to 8 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85",
    tags: ["Desserts"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Makers of Milkshakes, B-57, Siva Elango Salai, 70 Feet Road, Periyar Nagar, Perambur, Chennai",
    latitude: 13.114231,
    longitude: 80.227385,
    sourceUrl:
      "https://www.eazydiner.com/chennai/makers-of-milkshakes-perambur-chennai-670213",
  },
  {
    id: "starbucks-airport",
    name: "Starbucks",
    area: "GST Road",
    description:
      "A Starbucks at Aerohub, next to the airport terminals. Open 8 am to 2 am.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=900&q=85",
    tags: ["Quick coffee", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Starbucks, Aerohub East Wing, MLCP Block, Chennai International Airport, GST Road, Meenambakkam, Chennai",
    latitude: 12.981913,
    longitude: 80.1652456,
    sourceUrl:
      "https://www.district.in/dining/chennai/starbucks-coffee-meenambakkam",
  },
  {
    id: "cafe-society",
    name: "Cafe Society",
    area: "GST Road",
    description:
      "An East Tambaram café with outdoor seating, books and Wi-Fi, open 2 pm to 11 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=900&q=85",
    tags: ["Catch up", "Work & study", "Outdoor seating"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Cafe Society, Jayasamy Nagar, East Tambaram, Tambaram, Chennai",
    latitude: 12.9214712,
    longitude: 80.1283037,
    sourceUrl:
      "https://www.district.in/dining/chennai/cafe-society-tambaram",
  },
  {
    id: "pronto",
    name: "Pronto The Coffee People",
    area: "GST Road",
    description:
      "Coffee and tea on Velachery Main Road in Selaiyur, with Wi-Fi. Pets are welcome.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=900&q=85",
    tags: ["Coffee date", "Work & study", "Tea"],
    wifi: true,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Pronto The Coffee People, 208 A, Velachery Main Road, Selaiyur, Chennai",
    latitude: 12.9228131,
    longitude: 80.1431467,
    sourceUrl:
      "https://www.district.in/dining/chennai/pronto-the-coffee-people-selaiyur",
  },
  {
    id: "kiteblu-cafe",
    name: "Kiteblu Café",
    area: "GST Road",
    description:
      "A Continental café in Sembakkam with room to work, open 11 am to 10 pm.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900&q=85",
    tags: ["Catch up", "Work & study"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery:
      "Kiteblu Café, 1, Guruswamy Nagar, Main Road, Sembakkam, Tambaram, Chennai",
    latitude: 12.9219725,
    longitude: 80.1629337,
    sourceUrl:
      "https://www.district.in/dining/chennai/kiteblu-caf%C3%A9-tambaram",
  },
  {
    id: "deats",
    name: "Deats Café",
    area: "GST Road",
    description:
      "A plant-filled rooftop café in East Tambaram serving frappes, burgers and momos.",
    price: "—",
    rating: "—",
    reviews: 0,
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=900&q=85",
    tags: ["Catch up", "Outdoor seating"],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: true,
    mapsQuery:
      "Deats Café, 39 Nehruji Street, East Tambaram, Chennai 600059",
    latitude: 12.91523,
    longitude: 80.130333,
    sourceUrl:
      "https://deatscafe.com/",
  },
];

// Overture Maps places, release 2026-12-16 (CDLA-Permissive-2.0 and Apache-2.0), scored 50% or more likely to exist.
// Rows are [id, name, area, kind, address, latitude, longitude].
// Imported cafés since looked into, by id. These details replace the imported ones.
const details = researched as Record<string, Partial<Cafe>>;

const standIn = createStandIns();
const importedCafes = (openCafes as [string, string, string, string, string, number, number][]).map(
  ([id, name, area, kind, address, latitude, longitude]): Cafe => ({
    id,
    name,
    area,
    description: "",
    price: "—",
    rating: "—",
    reviews: 0,
    image: standIn(name, kind, area),
    tags: [kind],
    wifi: false,
    outlets: false,
    quiet: false,
    outdoor: false,
    mapsQuery: `${name}, ${address}`,
    latitude,
    longitude,
    sourceUrl: "https://overturemaps.org/",
    unchecked: !(id in details),
    ...details[id],
  })
);

export const cafes: Cafe[] = [
  ...checkedCafes.map((cafe) => ({ ...cafe, hours: (listedHours as Record<string, Hours>)[cafe.id] })),
  ...importedCafes.filter((cafe) => !cafe.unchecked),
  ...importedCafes.filter((cafe) => cafe.unchecked),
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
  "ECR",
  "Mylapore",
  "RA Puram",
  "Royapettah",
  "Kilpauk",
  "Egmore",
  "Ashok Nagar",
  "Guindy",
  "Porur",
  "Mogappair",
  "Perambur",
  "GST Road",
  "Triplicane",
  "Vadapalani",
  "George Town",
  "Thiruvanmiyur",
  "Aminjikarai",
  "Medavakkam",
  "Nanganallur",
  "Royapuram",
  "Valasaravakkam",
  "Kolathur",
  "Ambattur",
  "Avadi",
];