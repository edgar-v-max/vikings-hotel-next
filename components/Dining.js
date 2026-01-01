import Image from "next/image";

export default function Dining() {
  return (
    <section>
      <div className="container">
        <div className="section-title">
          <h2>Fine Dining</h2>
          <p>Enjoy exquisite cuisine prepared by our top-tier chefs.</p>
        </div>
        <div className="dining-grid">
          {/* IMAGE PLACEHOLDER: Replace with your own image */}
          <Image
            src="/assets/images/dining.jpg"
            alt="Dining"
            width={1200}
            height={800}
            className="dining-img"
          />
          <p>Experience world-class meals in a serene and elegant environment.</p>
        </div>
      </div>
    </section>
  );
}
