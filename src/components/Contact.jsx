const Contact = () => {
  return (
    <section className="contact-section" id="contact" >
      <h2 className="section-title">Contact</h2>
      <p className="contact-subtitle">
        To get in touch, please fill out the contact form with the necessary details.
      </p>

      <div className="contact-container">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <div className="contact-item">
            <div className="icon">📍</div>
            <div>
              <h4>Address</h4>
              <p>Bhubaneswar, Odisha, India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon">📞</div>
            <div>
              <h4>Contact Number</h4>
              <p>+91 7978353237</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="icon">✉️</div>
            <div>
              <h4>Email</h4>
              <p>pawankindo2003@gmail.com</p>
            </div>
          </div>

          {/* MAP */}
          <div className="map-box">
            <iframe
              title="Bhubaneswar"
              src="https://www.google.com/maps?q=Bhubaneswar,Odisha,India&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form>
            <div className="form-row">
              <div>
                <label>Your Name</label>
                <input type="text" />
              </div>
              <div>
                <label>Your Email</label>
                <input type="email" />
              </div>
            </div>

            <div>
              <label>Subject</label>
              <input type="text" />
            </div>

            <div>
              <label>Message</label>
              <textarea rows="5"></textarea>
            </div>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
