import Link from "next/link";

export default function NotFound() {
  return (
    <main className="empty-state not-found">
      <h1>That page isn’t in the guide</h1>
      <Link href="/explore" className="button-primary">See all cafés</Link>
    </main>
  );
}
