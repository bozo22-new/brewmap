"use client";

import { Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import type { Cafe } from "@/lib/cafes";
import { openStatus } from "@/lib/hours";
import { formatDistance, kilometres, knownPlace } from "@/lib/location";
import type { Place } from "@/lib/location";
import { createSearch } from "@/lib/search";
import { useNow } from "@/lib/useNow";
import { LAST_SEARCH } from "@/components/CafeActions";
import CafeCard from "@/components/CafeCard";
import CafeMap from "@/components/CafeMapLoader";
import NearMeButton from "@/components/NearMeButton";
import { useSavedCafes } from "@/components/SavedCafesProvider";
import Tumbler from "@/components/Tumbler";

type SortOption = "recommended" | "near" | "rating" | "price-low" | "price-high";

// Every listing counts as a café in Chennai, whatever it calls itself.
const search = createSearch(cafes.map((cafe) => `cafe ${cafe.name} ${cafe.area} ${cafe.description} ${cafe.mapsQuery} ${cafe.tags.join(" ")} chennai`));

// Only offer filters and sorts the listings can answer; they appear once the data has them.
const PAGE = 48;
const facilityFilters = [
  "Checked",
  "Open now",
  cafes.some((cafe) => cafe.wifi) && "Wi-Fi",
  cafes.some((cafe) => cafe.outlets) && "Power outlets",
  cafes.some((cafe) => cafe.quiet) && "Quiet",
  cafes.some((cafe) => cafe.outdoor) && "Outdoor",
].filter((filter): filter is string => Boolean(filter));
const hasPrices = cafes.some((cafe) => cafe.price !== "—");
const moods = ["Work & study", "Catch up", "Coffee date", "Specialty coffee"];

const moodMatches: Record<string, string[]> = {
  "Work & study": ["work & study", "work friendly", "laptop friendly"],
  "Catch up": ["catch up", "brunch", "cosy"],
  "Coffee date": ["coffee date", "coffee dates", "cosy"],
  "Specialty coffee": ["specialty coffee"],
};

// The filters live in the address, so a search can be shared and is still there on the way back.
function readFilters(params: URLSearchParams) {
  const pick = (name: string, allowed: string[], fallback: string) => {
    const value = params.get(name);
    return value && allowed.includes(value) ? value : fallback;
  };
  return {
    query: params.get("q") ?? "",
    area: pick("area", areas, "All areas"),
    filters: facilityFilters.filter((filter) => params.getAll("filter").includes(filter)),
    activeMood: pick("mood", moods, ""),
    sortBy: pick("sort", [...(knownPlace() ? ["near"] : []), "rating", ...(hasPrices ? ["price-low", "price-high"] : [])], "recommended") as SortOption,
    limit: Math.max(PAGE, Number(params.get("show")) || 0),
  };
}

function writeFilters({ query, area, filters, activeMood, sortBy, limit }: ReturnType<typeof readFilters>) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (area !== "All areas") params.set("area", area);
  if (activeMood) params.set("mood", activeMood);
  filters.forEach((filter) => params.append("filter", filter));
  if (sortBy !== "recommended") params.set("sort", sortBy);
  if (limit > PAGE) params.set("show", String(limit));
  return params.toString();
}

function distanceTo(cafe: Cafe, place: Place) {
  return cafe.latitude == null || cafe.longitude == null ? Infinity : kilometres(place, { latitude: cafe.latitude, longitude: cafe.longitude });
}

function priceValue(price: string) {
  return price === "—" ? 99 : price.length;
}

function ExploreContent() {
  const params = useSearchParams();
  const [initial] = useState(() => readFilters(params));
  const [query, setQuery] = useState(initial.query);
  const [area, setArea] = useState(initial.area);
  const [filters, setFilters] = useState(initial.filters);
  const [activeMood, setActiveMood] = useState(initial.activeMood);
  const [sortBy, setSortBy] = useState(initial.sortBy);
  const { isSaved, toggleSaved } = useSavedCafes();
  const [here, setHere] = useState<Place | undefined>(knownPlace);
  const [problem, setProblem] = useState("");
  const now = useNow();
  const openIds = useMemo(
    () => new Set(cafes.filter((cafe) => cafe.hours && now && openStatus(cafe.hours, now).open).map((cafe) => cafe.id)),
    [now]
  );
  const near = sortBy === "near" ? here : undefined;
  const [selected, setSelected] = useState<string>();
  const [limit, setLimit] = useState(initial.limit);
  const [mode, setMode] = useState<"list" | "map">("list");

  const address = writeFilters({ query, area, filters, activeMood, sortBy, limit });
  const written = useRef(params.toString());

  useEffect(() => {
    try {
      sessionStorage.setItem(LAST_SEARCH, address);
    } catch {
      // Storage can be blocked; the back link then leads to the full list.
    }
    if (address === written.current) return;
    // Browsers limit how often an address may change, so wait for a pause in typing.
    const timer = setTimeout(() => {
      written.current = address;
      window.history.replaceState(null, "", address ? `/explore?${address}` : "/explore");
    }, 300);
    return () => clearTimeout(timer);
  }, [address]);

  // A link to another search, such as Explore in the header, arrives while this page is already open.
  useEffect(() => {
    const current = new URLSearchParams(window.location.search);
    if (current.toString() === written.current) return;
    written.current = current.toString();
    const next = readFilters(current);
    setQuery(next.query);
    setArea(next.area);
    setFilters(next.filters);
    setActiveMood(next.activeMood);
    setSortBy(next.sortBy);
    setLimit(next.limit);
  }, [params]);

  const toggleFilter = (value: string) => {
    setFilters((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const chooseMood = (mood: string) => {
    setActiveMood((current) => (current === mood ? "" : mood));
    setQuery("");
  };

  const clearFilters = () => {
    setQuery("");
    setArea("All areas");
    setFilters([]);
    setActiveMood("");
    setSortBy("recommended");
    setLimit(PAGE);
  };

  const results = useMemo(() => {
    const found = search(query);
    const matchingCafes = cafes.filter((cafe, index) => {
      const matchesArea = area === "All areas" || cafe.area === area;
      const queryMoodTags = moodMatches[query.trim()] || [];
      const matchesQuery =
        found.has(index) ||
        queryMoodTags.some((tag) => cafe.tags.some((cafeTag) => cafeTag.toLowerCase() === tag));
      const matchesMood =
        !activeMood ||
        (moodMatches[activeMood] || []).some((tag) =>
          cafe.tags.some((cafeTag) => cafeTag.toLowerCase() === tag)
        );
      const matchesChecked = !filters.includes("Checked") || !cafe.unchecked;
      const matchesOpen = !filters.includes("Open now") || openIds.has(cafe.id);
      const matchesWifi = !filters.includes("Wi-Fi") || cafe.wifi;
      const matchesOutlets = !filters.includes("Power outlets") || cafe.outlets;
      const matchesQuiet = !filters.includes("Quiet") || cafe.quiet;
      const matchesOutdoor = !filters.includes("Outdoor") || cafe.outdoor;

      return (
        matchesArea &&
        matchesQuery &&
        matchesMood &&
        matchesChecked &&
        matchesOpen &&
        matchesWifi &&
        matchesOutlets &&
        matchesQuiet &&
        matchesOutdoor
      );
    });

    if (near) {
      const distance = new Map(matchingCafes.map((cafe) => [cafe, distanceTo(cafe, near)]));
      matchingCafes.sort((a, b) => distance.get(a)! - distance.get(b)!);
    } else if (sortBy === "rating") {
      matchingCafes.sort((a, b) => (b.rating === "—" ? -1 : Number(b.rating)) - (a.rating === "—" ? -1 : Number(a.rating)));
    } else if (sortBy === "price-low") {
      matchingCafes.sort((a, b) => priceValue(a.price) - priceValue(b.price));
    } else if (sortBy === "price-high") {
      matchingCafes.sort((a, b) => priceValue(b.price) - priceValue(a.price));
    }

    return matchingCafes;
  }, [query, area, filters, activeMood, sortBy, near, openIds]);

  // Redrawing hundreds of pins must not hold up typing in the search box.
  const mapResults = useDeferredValue(results);
  const isFiltered = Boolean(query || near || filters.length || activeMood || area !== "All areas");

  return (
    <main className="explore-page">
      <h1>Cafés in Chennai</h1>

      <div className="explore-controls">
        <div className="search-box">
          <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveMood("");
            }}
            aria-label="Search cafés"
            placeholder="Name, area or tag"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}
        </div>
        <select value={area} onChange={(event) => setArea(event.target.value)} aria-label="Filter by neighbourhood">
          {areas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="explore-filters">
        <div className="chip-row" role="group" aria-label="Mood">
          {moods.map((mood) => (
            <button key={mood} type="button" className="chip" onClick={() => chooseMood(mood)} aria-pressed={activeMood === mood}>
              {mood}
            </button>
          ))}
        </div>
        <div className="chip-row" role="group" aria-label="Amenities">
          <NearMeButton
            active={Boolean(near)}
            onFound={(place) => {
              setHere(place);
              setSortBy("near");
            }}
            onOff={() => setSortBy("recommended")}
            onProblem={setProblem}
          />
          {facilityFilters.map((filter) => (
            <button key={filter} type="button" className="chip" onClick={() => toggleFilter(filter)} aria-pressed={filters.includes(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      <p className="near-problem" role="status">{problem || (filters.includes("Open now") && "Only cafés with listed hours are shown.")}</p>

      <div className="mobile-view-toggle" data-mode={mode}>
        <button type="button" onClick={() => setMode("list")} aria-pressed={mode === "list"}>List</button>
        <button type="button" onClick={() => setMode("map")} aria-pressed={mode === "map"}>Map</button>
      </div>

      <div className="explore-layout">
        <div className={`results-panel ${mode === "map" ? "hide-mobile" : ""}`}>
          <div className="results-top">
            <span role="status">{results.length} {results.length === 1 ? "café" : "cafés"}</span>
            {isFiltered && <button type="button" className="clear-filters" onClick={clearFilters}>Clear filters</button>}
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortOption)} aria-label="Sort cafés">
              <option value="recommended">Guide order</option>
              {here && <option value="near">Nearest first</option>}
              <option value="rating">Highest rated</option>
              {hasPrices && <option value="price-low">Price: low to high</option>}
              {hasPrices && <option value="price-high">Price: high to low</option>}
            </select>
          </div>

          {results.length > 0 ? (
            <div className="results-grid">
              {results.slice(0, limit).map((cafe) => (
                <CafeCard
                  key={cafe.id}
                  cafe={cafe}
                  saved={isSaved(cafe.id)}
                  onSave={() => toggleSaved(cafe.id)}
                  selected={selected === cafe.id}
                  onSelect={setSelected}
                  distance={near && formatDistance(distanceTo(cafe, near))}
                />
              ))}
              {results.length > limit && (
                <button type="button" className="button-secondary show-more" onClick={() => setLimit(limit + PAGE)}>Show more cafés</button>
              )}
            </div>
          ) : (
            <div className="empty-state">
              <Tumbler size={40} />
              <h2>No cafés match</h2>
              <p>Try another area or take a filter off.</p>
              <button type="button" className="button-secondary" onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>

        <div className={`map-panel ${mode === "list" ? "hide-mobile" : ""}`}>
          <CafeMap items={mapResults} selected={selected} onSelect={setSelected} here={near} />
        </div>
      </div>
    </main>
  );
}

export default function Explore() {
  return (
    <Suspense
      fallback={
        <main className="explore-page">
          <h1>Cafés in Chennai</h1>
        </main>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
