"use client";

import { useEffect } from "react";

type LightboxProps = {
  isOpen: boolean;
  image: string;
  title: string;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  counter: string;
};

export default function Lightbox({
  isOpen,
  image,
  title,
  onClose,
  onNext,
  onPrev,
  counter,
}: LightboxProps) {

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        onNext();
      }

      if (event.key === "ArrowLeft") {
        onPrev();
      }

      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onNext, onPrev, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.95)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: "90%",
          maxHeight: "90%",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "-50px",
            right: "0",
            fontSize: "35px",
            background: "none",
            border: "none",
            color: "red",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        {/* Image + Navigation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            style={{
              fontSize: "40px",
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            ◀
          </button>

          <img
            src={image}
            alt={title}
            style={{
              maxWidth: "100%",
              maxHeight: "80vh",
              borderRadius: "10px",
            }}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            style={{
              fontSize: "40px",
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            ▶
          </button>
        </div>

        {/* Counter + Title */}
        <div
          style={{
            color: "white",
            textAlign: "center",
            marginTop: "15px",
          }}
        >
          <p
            style={{
              color: "#c8a96e",
              marginBottom: "8px",
              fontSize: "15px",
              letterSpacing: "2px",
            }}
          >
            {counter}
          </p>

          <h2>{title}</h2>
        </div>
      </div>
    </div>
  );
}