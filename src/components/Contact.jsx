import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          label="Contact"
          title="Let's work together"
          description="Open to data analyst internships, freelance analytics work, and collaboration opportunities."
        />

        <div className="contact__grid">
          <motion.div
            className="glass-card contact__info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Get in touch</h3>
            <p>
              Whether you need SEO analytics, e-commerce reporting, or dashboard support —
              I&apos;d love to hear from you.
            </p>

            <div className="contact__details">
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} />
                {profile.email}
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <Phone size={18} />
                {profile.phone}
              </a>
              <span>
                <MapPin size={18} />
                {profile.location}
              </span>
            </div>
          </motion.div>

          <motion.form
            className="glass-card contact__form"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-row">
              <label>
                Name
                <input type="text" placeholder="Your name" />
              </label>
              <label>
                Email
                <input type="email" placeholder="you@email.com" />
              </label>
            </div>
            <label>
              Message
              <textarea rows={5} placeholder="Tell me about your project..." />
            </label>
            <motion.button
              type="submit"
              className="btn btn--primary btn--full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send size={18} />
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
