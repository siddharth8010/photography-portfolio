"use client";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "Every great photograph starts with understanding your vision, purpose, and style.",
  },
  {
    number: "02",
    title: "Capture",
    text: "Using creativity, lighting, and composition to preserve authentic moments.",
  },
  {
    number: "03",
    title: "Edit",
    text: "Each photograph is professionally color graded and refined to perfection.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "Final images are delivered in high quality, ready for print and digital use.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      style={{
        background: "#0a0a0a",
        color: "white",
        padding: "120px 8%",
      }}
    >
      <p
        style={{
          color: "#c8a96e",
          textTransform: "uppercase",
          letterSpacing: "3px",
          textAlign: "center",
          marginBottom: "15px",
        }}
      >
        My Process
      </p>

      <h2
        style={{
          textAlign: "center",
          fontSize: "50px",
          marginBottom: "80px",
        }}
      >
        Turning moments into memories.
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "35px",
        }}
      >
        {steps.map((step) => (
          <div
            key={step.number}
            style={{
              background: "#151515",
              padding: "35px",
              borderRadius: "18px",
              border: "1px solid rgba(255,255,255,.08)",
              transition: "0.35s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.border =
                "1px solid rgba(200,169,110,.6)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(200,169,110,.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.border =
                "1px solid rgba(255,255,255,.08)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <h1
              style={{
                fontSize: "58px",
                color: "#c8a96e",
                marginBottom: "20px",
              }}
            >
              {step.number}
            </h1>

            <h3
              style={{
                fontSize: "28px",
                marginBottom: "18px",
              }}
            >
              {step.title}
            </h3>

            <p
              style={{
                color: "#bdbdbd",
                lineHeight: "1.8",
                fontSize: "17px",
              }}
            >
              {step.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}