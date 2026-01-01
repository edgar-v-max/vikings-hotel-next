import Image from "next/image";
import Link from "next/link";

export default function RoomsGrid() {
  return (
    <section id="rooms">
      <div className="container">
        <div className="section-title">
          <h2>Our Rooms</h2>
          <p>Choose from a range of beautifully crafted rooms.</p>
        </div>

        <div className="rooms-grid">
          <div className="room-card">
            {/* IMAGE PLACEHOLDER: Replace with your own image */}
            <Image
              src="/assets/images/room-deluxe.jpeg"
              alt="Deluxe Room"
              width={1200}
              height={800}
              className="room-img"
            />
            <div className="room-content">
              <h3>Deluxe Room</h3>
              <p>Spacious and stylish for ultimate relaxation.</p>
            </div>
          </div>
          <div className="room-card">
            {/* IMAGE PLACEHOLDER: Replace with your own image */}
            <Image
              src="/assets/images/room-suite.jpg"
              alt="Executive Suite"
              width={1200}
              height={800}
              className="room-img"
            />
            <div className="room-content">
              <h3>Executive Suite</h3>
              <p>Perfect blend of luxury, privacy, and sophistication.</p>
            </div>
          </div>
        </div>

        <div className="cta">
          <h2>Book Your Stay Today</h2>
          <p>Experience the difference of premium hospitality.</p>
          <Link href="/contact">
            <a className="btn">Contact Us</a>
          </Link>
        </div>
      </div>
    </section>
  );
}
