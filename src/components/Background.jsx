import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <div className="background__gradient" />
      <div className="background__grid" />
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="background__orb"
          style={{
            left: `${10 + i * 15}%`,
            top: `${15 + (i % 3) * 25}%`,
            width: `${120 + i * 40}px`,
            height: `${120 + i * 40}px`,
            background:
              i % 2 === 0
                ? "radial-gradient(circle, rgba(34,211,238,0.15), transparent 70%)"
                : "radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)",
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, i % 2 === 0 ? 20 : -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
