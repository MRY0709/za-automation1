function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-container">
        <h1>Contact Us</h1>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea rows="6" placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <p>📍 Office F-201, Building No. 137, Al Barah, Dubai</p>

          <p>📞 +971 55 962 6398</p>

          <p>✉️ zaki@zaautomation.com</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
