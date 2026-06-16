import { motion } from "framer-motion";
import { GraduationCap, Languages, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications, education, interests, languages, profile } from "../data/content";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          label="About Me"
          title="Turning data into decisions"
          description="A Computer Science student passionate about analytics, reporting, and building insights that drive real business outcomes."
        />

        <div className="about__grid">
          <motion.div
            className="glass-card about__card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about__icon">
              <Sparkles size={22} />
            </div>
            <h3>Who I Am</h3>
            <p>{profile.summary}</p>
            <p>
              I combine technical skills in SQL, Python, and BI tools with hands-on
              experience in SEO analytics, e-commerce reporting, and content performance
              tracking. I enjoy finding patterns in data and presenting them clearly.
            </p>
          </motion.div>

          <motion.div
            className="glass-card about__card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="about__icon">
              <GraduationCap size={22} />
            </div>
            <h3>Education</h3>
            {education.map((edu) => (
              <div key={edu.degree} className="about__edu-item">
                <strong>
                  {edu.degree} in {edu.field}
                </strong>
                <span>
                  {edu.school} &middot; {edu.period}
                </span>
              </div>
            ))}
            {certifications.map((cert) => (
              <div key={cert.name} className="about__edu-item">
                <strong>{cert.name}</strong>
                <span>{cert.period}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="glass-card about__card about__card--wide"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about__icon">
              <Languages size={22} />
            </div>
            <h3>Languages & Interests</h3>
            <div className="tag-list">
              {languages.map((lang) => (
                <span key={lang} className="tag">
                  {lang}
                </span>
              ))}
            </div>
            <div className="tag-list tag-list--muted">
              {interests.map((interest) => (
                <span key={interest} className="tag tag--outline">
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
