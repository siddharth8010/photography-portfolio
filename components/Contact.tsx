"use client";

import { useState } from "react";

const FORM_ENDPOINT = "https://formspree.io/f/xqevqlaz";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSuccess(
          "📸 Thank you for reaching out! Your message has been sent successfully. I'll get back to you as soon as possible."
        );
        form.reset();
      } else {
        setError("❌ Failed to send your message. Please try again.");
      }
    } catch {
      setError("❌ Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <section
      id="contact"
      style={{
        background: "#111",
        color: "white",
        padding: "100px 8%",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <p
          style={{
            color: "#c8a96e",
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          Contact
        </p>

        <h2
          style={{
            fontSize: "48px",
            marginTop: "10px",
            marginBottom: "20px",
          }}
        >
          Let's Create Something Amazing
        </h2>

        <p
          style={{
            color: "#bdbdbd",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          Have a photography project, collaboration, or just want to say
          hello? I'd love to hear from you.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "60px",
        }}
      >
        {/* Contact Information */}
        <div>
          <h3
            style={{
              fontSize: "30px",
              marginBottom: "30px",
            }}
          >
            Get In Touch
          </h3>

          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ color: "#c8a96e" }}>📍 Location</h4>
            <p>Kannur, Kerala, India</p>
          </div>

          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ color: "#c8a96e" }}>📧 Email</h4>
            <p>siddharthsuresh57@gmail.com</p>
          </div>

          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ color: "#c8a96e" }}>📱 Phone</h4>
            <p>+91 9947676051</p>
          </div>

          <div style={{ marginBottom: "25px" }}>
            <h4 style={{ color: "#c8a96e" }}>📸 Specialities</h4>
            <p>Evnets • Portrait • Motography • Landscape</p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            style={inputStyle}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            style={inputStyle}
          />

          <input
            type="tel"
            name="phone"
            placeholder="+91 9876543210"
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number"
            required
            style={inputStyle}
          />

          <textarea
            name="message"
            placeholder="Tell me about your project..."
            required
            rows={6}
            style={{
              ...inputStyle,
              resize: "none",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#c8a96e",
              color: "#111",
              padding: "15px",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <p
              style={{
                color: "#66ff99",
                lineHeight: "1.8",
              }}
            >
              {success}
            </p>
          )}

          {error && (
            <p
              style={{
                color: "#ff6b6b",
                lineHeight: "1.8",
              }}
            >
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "15px",
  background: "#1b1b1b",
  border: "1px solid #333",
  color: "white",
  borderRadius: "8px",
  fontSize: "16px",
  outline: "none",
};