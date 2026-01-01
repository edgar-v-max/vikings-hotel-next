import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-overlay">
          <h1>Experience Luxury & Comfort</h1>
          <p>Welcome to The Vikings Hotel — where premium hospitality meets timeless elegance.</p>
          <Link href="/rooms">
            <a className="btn">View Rooms</a>
          </Link>
        </div>
      </div>
    </section>
  );
}
