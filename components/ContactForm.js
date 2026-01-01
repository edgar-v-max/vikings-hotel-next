export default function ContactForm() {
  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Send us a message and we’ll get back to you shortly.</p>
        </div>

        <form className="form">
          <h2>Contact Form</h2>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="btnn">Send Message</button>
        </form>
      </div>
    </section>
  );
}
