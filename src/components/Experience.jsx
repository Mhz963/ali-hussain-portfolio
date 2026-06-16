import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          description="Hands-on roles where I analyzed data, built reports, and delivered actionable insights."
        />

        <div className="timeline">
          {experience.map((job, index) => (
            <motion.article
              key={job.role}
              className="timeline__item glass-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="timeline__marker" />
              <div className="timeline__content">
                <span className="timeline__period">{job.period}</span>
                <h3>{job.role}</h3>
                <p className="timeline__company">{job.company}</p>
                <ul>
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
