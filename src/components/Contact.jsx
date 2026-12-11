import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={`container ${styles.container}`}>
        
        <div className={styles.header}>
          <span className="text-label">Inquiries</span>
          <h2 className="text-display" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4rem)', marginTop: '0.85rem' }}>
            Let's talk about<br />your day.
          </h2>
          <p className={styles.subtitle}>
            Now booking weddings and portrait sessions for 2027.
          </p>
        </div>

        <div className={styles.formWrapper}>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.inputGroup}>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" required />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" required />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="type">Type of Shoot</label>
              <select id="type" defaultValue="" required>
                <option value="" disabled>Select...</option>
                <option value="wedding">Wedding / Cinematic Film</option>
                <option value="portrait">Editorial Portrait</option>
                <option value="product">Commercial / Product</option>
                <option value="other">Other Inquiry</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" required></textarea>
            </div>

            <button type="submit" className="btn-primary" data-cursor="SUBMIT">
              Send Inquiry
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
