"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Coffee, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import CafeMap from '@/components/CafeMapLoader';
import { useSavedCafes } from "@/components/SavedCafesProvider";

type SortOption = "recommended" | "rating" | "price-low" | "price-high";

const facilityFilters = ["Wi-Fi", "Power outlets", "Quiet", "Outdoor"];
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
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const { isSaved, toggleSaved } = useSavedCafes();
  const [selected, setSelected] = useState<string>();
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
      const searchableText = `${cafe.name} ${cafe.area} ${cafe.description} ${cafe.tags.join(" ")}`.toLowerCase();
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
      const matchesWifi = !filters.includes("Wi-Fi") || cafe.wifi;
      const matchesOutlets = !filters.includes("Power outlets") || cafe.outlets;
      const matchesQuiet = !filters.includes("Quiet") || cafe.quiet;
      const matchesOutdoor = !filters.includes("Outdoor") || cafe.outdoor;

      return (
        matchesArea &&
        matchesQuery &&
        matchesMood &&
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

  const activeFilterCount = filters.length + (activeMood ? 1 : 0);

  return (
    <main className="explore-page">
      <div className="explore-intro" data-enter>
        <div className="eyebrow">30 listings · eight neighbourhoods</div>
        <h1>
          Find cafés in <em>Chennai.</em>
        </h1>
        <p>Search by café name, neighbourhood, mood or listed amenity.</p>
      </div>

      <div className="explore-controls">
        <div className="explore-search-field">
          <label htmlFor="cafe-search">Search cafés</label>
          <div className="explore-search">
            <Search size={17} aria-hidden="true" />
            <input
              id="cafe-search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveMood("");
              }}
              placeholder="Name, neighbourhood or tag"
            />
            {query && (
              <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <label className="sr-select-label">
          <span className="sr-only">Filter by neighbourhood</span>
          <select value={area} onChange={(event) => setArea(event.target.value)} aria-label="Filter by neighbourhood">
          {areas.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
          </select>
        </label>

        <button
          className={`filter-toggle ${showFilters ? "active" : ""}`}
          onClick={() => setShowFilters((current) => !current)}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal size={16} /> Filters
          {activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>}
        </button>
      </div>

      <div className="explore-moods">
        <span className="explore-moods-label">IN THE MOOD FOR</span>
        {moods.map((mood) => (
          <button
            key={mood}
            className={`filter-chip ${activeMood === mood ? "selected" : ""}`}
            onClick={() => chooseMood(mood)}
            aria-pressed={activeMood === mood}
          >
            {mood}
          </button>
        ))}
      </div>

      {showFilters && (
        <section className="advanced-filters" aria-label="Facility filters">
          <div>
            <strong>What do you need?</strong>
            <p>Choose the facilities that matter to you.</p>
          </div>
          <div className="advanced-filter-options">
            {facilityFilters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${filters.includes(filter) ? "selected" : ""}`}
                onClick={() => toggleFilter(filter)}
                aria-pressed={filters.includes(filter)}
              >
                <Filter size={12} /> {filter}
              </button>
            ))}
          </div>
          <button className="clear-filters" onClick={clearFilters}>Clear all</button>
        </section>
      )}

      <div className="filter-row">
        {filters.map((filter) => (
          <button className="active-filter-tag" key={filter} onClick={() => toggleFilter(filter)}>
            {filter} <X size={12} />
          </button>
        ))}
        {activeMood && (
          <button className="active-filter-tag" onClick={() => setActiveMood("")}>
            {activeMood} <X size={12} />
          </button>
        )}
        <span className="results-count">{results.length} {results.length === 1 ? "place" : "places"} to explore</span>
      </div>

      <div className="mobile-view-toggle">
        <button className={mode === "list" ? "active" : ""} onClick={() => setMode("list")} aria-pressed={mode === "list"}>List</button>
        <button className={mode === "map" ? "active" : ""} onClick={() => setMode("map")} aria-pressed={mode === "map"}>Map</button>
      </div>

      <div className="explore-layout">
        <div className={`results-panel ${mode === "map" ? "hide-mobile" : ""}`}>
          <div className="results-top">
            <span>Showing {results.length} cafés</span>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value as SortOption)} aria-label="Sort cafés">
                <option value="recommended">Recommended</option>
                <option value="rating">Highest rated</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>

          {results.length > 0 ? (
            <div className="results-grid">
              {results.map((cafe) => (
                <CafeCard
                  key={cafe.id}
                  cafe={cafe}
                  saved={isSaved(cafe.id)}
                  onSave={() => toggleSaved(cafe.id)}
                  selected={selected === cafe.id}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Coffee size={28} />
              <h3>No cafés found just yet.</h3>
              <p>Try another search, choose a different area or remove a filter.</p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>

        <div className={`map-panel ${mode === "list" ? "hide-mobile" : ""}`}>
          <CafeMap items={results} selected={selected} onSelect={setSelected} />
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
          Loading cafés...
        </main>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
