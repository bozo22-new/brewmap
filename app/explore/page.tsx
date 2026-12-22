"use client";

import { Suspense, useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import CafeMap from "@/components/CafeMapLoader";
import { useSavedCafes } from "@/components/SavedCafesProvider";
import Tumbler from "@/components/Tumbler";

type SortOption = "recommended" | "rating" | "price-low" | "price-high";

// Only offer filters and sorts the listings can answer; they appear once the data has them.
const PAGE = 48;
const facilityFilters = [
  "Checked",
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

function priceValue(price: string) {
  return price === "—" ? 99 : price.length;
}

function ExploreContent() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") || "");
  const [area, setArea] = useState(params.get("area") || "All areas");
  const [filters, setFilters] = useState<string[]>([]);
  const [activeMood, setActiveMood] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const { isSaved, toggleSaved } = useSavedCafes();
  const [selected, setSelected] = useState<string>();
  const [limit, setLimit] = useState(PAGE);
  const [mode, setMode] = useState<"list" | "map">("list");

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
  };

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchingCafes = cafes.filter((cafe) => {
      const matchesArea = area === "All areas" || cafe.area === area;
      const searchableText = `${cafe.name} ${cafe.area} ${cafe.description} ${cafe.mapsQuery.replace("Chennai", "")} ${cafe.tags.join(" ")}`.toLowerCase();
      const queryMoodTags = moodMatches[query.trim()] || [];
      const matchesQuery =
        !normalizedQuery ||
        searchableText.includes(normalizedQuery) ||
        queryMoodTags.some((tag) => cafe.tags.some((cafeTag) => cafeTag.toLowerCase() === tag));
      const matchesMood =
        !activeMood ||
        (moodMatches[activeMood] || []).some((tag) =>
          cafe.tags.some((cafeTag) => cafeTag.toLowerCase() === tag)
        );
      const matchesChecked = !filters.includes("Checked") || !cafe.unchecked;
      const matchesWifi = !filters.includes("Wi-Fi") || cafe.wifi;
      const matchesOutlets = !filters.includes("Power outlets") || cafe.outlets;
      const matchesQuiet = !filters.includes("Quiet") || cafe.quiet;
      const matchesOutdoor = !filters.includes("Outdoor") || cafe.outdoor;

      return (
        matchesArea &&
        matchesQuery &&
        matchesMood &&
        matchesChecked &&
        matchesWifi &&
        matchesOutlets &&
        matchesQuiet &&
        matchesOutdoor
      );
    });

    if (sortBy === "rating") {
      matchingCafes.sort((a, b) => (b.rating === "—" ? -1 : Number(b.rating)) - (a.rating === "—" ? -1 : Number(a.rating)));
    } else if (sortBy === "price-low") {
      matchingCafes.sort((a, b) => priceValue(a.price) - priceValue(b.price));
    } else if (sortBy === "price-high") {
      matchingCafes.sort((a, b) => priceValue(b.price) - priceValue(a.price));
    }

    return matchingCafes;
  }, [query, area, filters, activeMood, sortBy]);

  // Redrawing hundreds of pins must not hold up typing in the search box.
  const mapResults = useDeferredValue(results);
  const isFiltered = Boolean(query || filters.length || activeMood || area !== "All areas");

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
          {facilityFilters.map((filter) => (
            <button key={filter} type="button" className="chip" onClick={() => toggleFilter(filter)} aria-pressed={filters.includes(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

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
          <CafeMap items={mapResults} selected={selected} onSelect={setSelected} />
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
