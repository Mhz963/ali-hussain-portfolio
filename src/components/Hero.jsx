import { motion } from "framer-motion";
import { ArrowDown, BarChart3, Mail, MapPin } from "lucide-react";
import { profile, stats } from "../data/content";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.span className="hero__badge" variants={item}>
            <BarChart3 size={16} />
            Data Analyst Portfolio
          </motion.span>

          <motion.h1 variants={item}>
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p className="hero__title" variants={item}>
            {profile.title} &middot; {profile.subtitle}
          </motion.p>

          <motion.p className="hero__summary" variants={item}>
            {profile.summary}
          </motion.p>

          <motion.div className="hero__meta" variants={item}>
            <span>
              <MapPin size={16} /> {profile.location}
            </span>
            <span>
              <Mail size={16} /> {profile.email}
            </span>
          </motion.div>

          <motion.div className="hero__actions" variants={item}>
            <button className="btn btn--primary" onClick={() => scrollTo("projects")}>
              View Projects
            </button>
            <button className="btn btn--ghost" onClick={() => scrollTo("contact")}>
              Get In Touch
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="hero__card hero__card--main">
            <div className="hero__card-header">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
              <span>analytics_dashboard.py</span>
            </div>
            <pre className="hero__code">{`import pandas as pd

df = pd.read_sql("SELECT * FROM metrics")
insights = df.groupby("channel").agg({
    "traffic": "sum",
    "conversions": "mean"
})

print(insights.head())`}</pre>
            <motion.div
              className="hero__chart"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
            >
              {[65, 45, 80, 55, 90, 70].map((h, i) => (
                <motion.div
                  key={i}
                  className="hero__bar"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 1 + i * 0.1, ease: "easeOut" }}
                />
              ))}
            </motion.div>
          </div>

          <motion.div
            className="hero__floating hero__floating--1"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>+24%</strong>
            <span>Traffic Growth</span>
          </motion.div>

          <motion.div
            className="hero__floating hero__floating--2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <strong>SQL</strong>
            <span>Query Ready</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero__stats container"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="hero__stat"
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        className="hero__scroll"
        onClick={() => scrollTo("about")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  );
}
