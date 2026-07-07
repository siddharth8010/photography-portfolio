"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="logo">
        SIDDHARTH SURESH PHOTOGRAPHY
      </a>

      <ul className="nav-links">
        <li>
          <a href="#portfolio">Portfolio</a>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#process">Process</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}