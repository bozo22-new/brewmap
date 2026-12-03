"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Coffee, MapPin, Search } from "lucide-react";
import { areas, cafes } from "@/lib/cafes";
import CafeCard from "@/components/CafeCard";
import CafeMap from "@/components/CafeMapLoader";
import { useSavedCafes } from "@/components/SavedCafesProvider";

const moods = ["Work & study", "Catch up", "Coffee date", "Specialty coffee"];
const neighbourhoods = areas.filter((area) => area !== "All areas");
export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { isSaved, toggleSaved } = useSavedCafes();
  const featured = cafes.filter((cafe) => cafe.featured).slice(0, 4);

  function searchCafes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/explore?q=${encodeURIComponent(value)}` : "/explore");
  }

  return (
    <main>
      <section className="hero site-width" data-enter aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> The Chennai café guide</div>
          <h1 id="home-title">Café guide<br />for <em>Chennai.</em></h1>
          <p className="hero-sub">Search {cafes.length} café listings across {neighbourhoods.length} Chennai neighbourhoods. Compare tags, listed amenities and map locations.</p>
          <label className="search-field-label" htmlFor="home-cafe-search">Search cafés by name, area or mood</label>
          <form className="search-box" onSubmit={searchCafes} role="search">
            <Search size={19} aria-hidden="true" />
            <input id="home-cafe-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Café, neighbourhood or mood" />
            <button type="submit">Find cafés <ArrowRight size={16} aria-hidden="true" /></button>
          </form>
          <div className="mood-row" aria-label="Search by mood">
            <span>Start with a mood</span>
            {moods.map((mood) => (
              <button className="mood" key={mood} type="button" onClick={() => router.push(`/explore?q=${encodeURIComponent(mood)}`)}>{mood}</button>
            ))}
          </div>
          <div className="hero-location"><MapPin size={16} aria-hidden="true" /> Currently showing <strong>Chennai, India</strong></div>
        </div>
        <div className="hero-map-frame">
          <CafeMap items={cafes} onSelect={(id) => router.push(`/cafe/${id}`)} />
          <div className="hero-map-badge"><Coffee size={18} aria-hidden="true" /><div><strong>{cafes.length} café listings</strong><span>Across {neighbourhoods.length} neighbourhoods</span></div></div>
          <div className="hero-map-legend"><MapPin size={15} aria-hidden="true" /> Select a pin to view a café</div>
        </div>
      </section>

      <section className="section featured-section" aria-labelledby="featured-title">
        <div className="site-width">
          <div className="section-heading">
            <div><div className="eyebrow">A place to begin</div><h2 id="featured-title">Cafés to start with</h2><p>Four listings from the Chennai guide.</p></div>
            <Link href="/explore" className="text-link">See all cafés <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="cafe-grid">
            {featured.map((cafe) => <CafeCard key={cafe.id} cafe={cafe} saved={isSaved(cafe.id)} onSave={() => toggleSaved(cafe.id)} />)}
          </div>
        </div>
      </section>

      <section className="section" id="neighbourhoods" aria-labelledby="areas-title">
        <div className="site-width">
          <div className="section-heading">
            <div><div className="eyebrow">Eight areas in the guide</div><h2 id="areas-title">Browse by neighbourhood</h2><p>Choose an area to see its cafés on the map.</p></div>
          </div>
          <div className="area-grid">
            {neighbourhoods.map((area, index) => <Link href={`/explore?area=${encodeURIComponent(area)}`} className="area-tile" key={area}><span>{String(index + 1).padStart(2, "0")}</span><strong>{area}</strong><ArrowRight size={17} aria-hidden="true" /></Link>)}
          </div>
        </div>
      </section>

      <section className="site-width about-band" id="about" aria-labelledby="about-title">
        <div><div className="eyebrow">How BrewMap works</div><h2 id="about-title">A guide to Chennai cafés</h2></div>
        <p>Search a café name, neighbourhood or mood. Compare listed amenities, bookmark cafés, then open directions when you are ready to go.</p>
      </section>
    </main>
  );
}
