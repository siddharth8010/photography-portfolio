"use client";

import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "#0d0d0d",
        color: "white",
        padding: "100px 8%",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "60px",
          alignItems: "center",
        }}
      >
        {/* Photo */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "300px",
              height: "400px",
              borderRadius: "20px",
              overflow: "hidden",
              border: "2px solid rgba(200,169,110,0.35)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
              transition: "0.4s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.04)";
              e.currentTarget.style.boxShadow =
                "0 30px 70px rgba(200,169,110,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 20px 50px rgba(0,0,0,0.45)";
            }}
          >
            <Image
              src="/self.jpeg"
              alt="Siddharth Suresh"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 300px"
              style={{
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <p
            style={{
              color: "#c8a96e",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "15px",
              fontWeight: 600,
            }}
          >
            About Me
          </p>

          <div
            style={{
              width: "70px",
              height: "3px",
              background: "#c8a96e",
              marginBottom: "30px",
              borderRadius: "10px",
            }}
          ></div>

          <h2
            style={{
              fontSize: "56px",
              lineHeight: "1.15",
              marginBottom: "25px",
              fontWeight: "bold",
              letterSpacing: "-1px",
            }}
          >
            Capturing stories,
            <br />
            not just photographs.
          </h2>

          <p
            style={{
              color: "#bdbdbd",
              lineHeight: "1.9",
              fontSize: "18px",
            }}
          >
            Hi, I'm{" "}
            <strong style={{ color: "white" }}>Siddharth Suresh</strong>, a
            passionate photographer from Kannur, Kerala. Photography is more
            than a hobby for me—it's a way of preserving emotions, beautiful
            places, and unforgettable moments through my lens.
          </p>

          <p
            style={{
              color: "#bdbdbd",
              lineHeight: "1.9",
              fontSize: "18px",
              marginTop: "20px",
            }}
          >
            My work focuses on portrait photography, motography, and landscape
            photography. Every frame I capture is carefully composed to tell a
            meaningful story and create a lasting impression.
          </p>

          <div
            style={{
              marginTop: "35px",
              display: "grid",
              gap: "14px",
              fontSize: "17px",
            }}
          >
            <div>📍 Kannur, Kerala</div>
            <div>📷 Portrait Photography</div>
            <div>🏍️ Motography</div>
            <div>🌄 Landscape Photography</div>
          </div>

          <a
            href="#contact"
            style={{
              display: "inline-block",
              marginTop: "40px",
              padding: "15px 35px",
              background: "transparent",
              color: "#c8a96e",
              border: "2px solid #c8a96e",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold",
              letterSpacing: "1px",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c8a96e";
              e.currentTarget.style.color = "#111";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#c8a96e";
            }}
          >
            Let's Work Together →
          </a>
        </div>
      </div>
    </section>
  );
}