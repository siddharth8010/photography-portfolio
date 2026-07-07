"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: "easeOut",
      }}
    >
      <div className="hero-content">
        <p className="hero-small">Photography Portfolio</p>

        <h1>
          Capturing
          <br />
          <span>moments</span>
          <br />
          Forever
        </h1>

        <p className="hero-description">
          Events, Portrait, Landscape & Motography Photographer based in Kannur, Kerala.
        </p>

        <a href="#portfolio" className="hero-btn">
          View My Work →
        </a>
      </div>
    </motion.section>
  );
}