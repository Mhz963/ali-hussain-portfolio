import { motion } from "framer-motion";
import {
  BarChart3,
  Briefcase,
  Database,
  Globe,
  Server,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/content";

const iconMap = {
  database: Database,
  chart: BarChart3,
  trending: TrendingUp,
  server: Server,
  briefcase: Briefcase,
  globe: Globe,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading
          label="Skills"
          title="Technical toolkit"
          description="Core competencies across data analysis, visualization, databases, and business intelligence."
        />

        <motion.div
          className="skills__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {skills.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <motion.div
                key={group.category}
                className="glass-card skills__card"
                variants={card}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <div className="skills__card-top">
                  <div className="skills__icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group.category}</h3>
                </div>
                <div className="tag-list">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      className="tag"
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
