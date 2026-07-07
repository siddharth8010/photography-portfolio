"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#0a0a0a",
        color: "white",
        padding: "80px 8% 30px",
        borderTop: "1px solid #222",
      }}
    >
      {/* Call to Action */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "20px",
          }}
        >
          Ready to Capture Your Next Story?
        </h2>

        <p
          style={{
            color: "#bdbdbd",
            maxWidth: "650px",
            margin: "0 auto 35px",
            lineHeight: "1.8",
          }}
        >
          Whether it's a portrait, landscape, or automotive shoot,
          let's create photographs you'll always remember.
        </p>

        <a
          href="#contact"
          style={{
            display: "inline-block",
            padding: "15px 35px",
            background: "#c8a96e",
            color: "#111",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Let's Work Together
        </a>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #222",
          marginBottom: "50px",
        }}
      />

      {/* Footer Content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "40px",
        }}
      >
        {/* Brand */}
        <div>
          <h2
            style={{
              color: "#c8a96e",
              marginBottom: "15px",
            }}
          >
            Siddharth Suresh Photography
          </h2>

          <p
            style={{
              color: "#bdbdbd",
              lineHeight: "1.8",
            }}
          >
            Capturing moments, preserving emotions, and creating timeless
            memories through photography.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ marginBottom: "20px" }}>Quick Links</h3>

          <p>
            <a href="#home" style={linkStyle}>
              Home
            </a>
          </p>

          <p>
            <a href="#portfolio" style={linkStyle}>
              Gallery
            </a>
          </p>

          <p>
            <a href="#about" style={linkStyle}>
              About
            </a>
          </p>

          <p>
            <a href="#contact" style={linkStyle}>
              Contact
            </a>
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 style={{ marginBottom: "20px" }}>Contact</h3>

          <p>📍 Kannur, Kerala</p>
          <p>📧 siddharthsuresh57@email.com</p>
          <p>📱 +91 9947676051</p>
        </div>

        {/* Social */}
        <div>
          <h3 style={{ marginBottom: "20px" }}>Follow Me</h3>

          <div
            style={{
              display: "flex",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            <a
              href="https://instagram.com/_.siddhuuu__"
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
            >
              <FaInstagram size={28} />
            </a>

            <a
              href="https://facebook.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
            >
              <FaFacebookF size={28} />
            </a>

            <a
              href="https://linkedin.com/in/siddharth-suresh-m-35aab1278"
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
            >
              <FaLinkedinIn size={28} />
            </a>

            <a
              href="https://wa.me/919947676051"
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
            >
              <FaWhatsapp size={28} />
            </a>

            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              style={iconStyle}
            >
              <FaGithub size={28} />
            </a>
          </div>
        </div>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #222",
          margin: "50px 0 30px",
        }}
      />

      {/* Bottom */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <p
            style={{
              color: "#c7cd23",
              textAlign: "center",
              lineHeight: "1.8",
            }}
          >
            Thank you for visiting my photography portfolio. You're currently viewing the initial testing release. More features and content will be added soon.
          </p>

        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          style={{
            background: "none",
            border: "none",
            color: "#c8a96e",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          ↑ Back to Top
        </button>
      </div>
    </footer>
  );
}

const linkStyle: React.CSSProperties = {
  color: "#bdbdbd",
  textDecoration: "none",
};

const iconStyle: React.CSSProperties = {
  color: "#c8a96e",
  textDecoration: "none",
  transition: "0.3s ease",
};