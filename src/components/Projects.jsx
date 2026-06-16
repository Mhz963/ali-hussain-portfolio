import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading
          label="Projects"
          title="Data in action"
          description="Selected projects showcasing analytics, reporting, and performance optimization."
        />

        <div className="projects__grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`glass-card projects__card projects__card--${index + 1}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="projects__card-glow" />
              <span className="projects__org">{project.org}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag tag--outline">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="projects__footer">
                <span className="projects__index">0{index + 1}</span>
                <button className="projects__link" aria-label={`View ${project.title}`}>
                  <ExternalLink size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
