"use client";



import { useState } from "react";
import Image from "next/image";
import { galleryItems } from "../data/gallery";
import Lightbox from "./Lightbox";


export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filtered =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.cat === filter);
      const nextPhoto = () => {
  const nextIndex = (currentIndex + 1) % filtered.length;

  setCurrentIndex(nextIndex);
  setSelectedImage(filtered[nextIndex].img);
  setSelectedTitle(filtered[nextIndex].title);
};

const prevPhoto = () => {
  const prevIndex =
    (currentIndex - 1 + filtered.length) % filtered.length;

  setCurrentIndex(prevIndex);
  setSelectedImage(filtered[prevIndex].img);
  setSelectedTitle(filtered[prevIndex].title);
};

  return (
    <section
      id="portfolio"
      style={{
        background: "#0a0a0a",
        padding: "80px 40px",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "30px",
        }}
      >
        My Portfolio
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "40px",
          flexWrap: "wrap",
        }}
      >
        {["all", "portrait", "motography", "landscape"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
              background: filter === cat ? "#c8a96e" : "#222",
              color: "white",
              border: "none",
              borderRadius: "6px",
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              setSelectedImage(item.img);
              setSelectedTitle(item.title);
              setCurrentIndex(filtered.findIndex((photo) => photo.id === item.id));
              setIsOpen(true);
            }}
              style={{ cursor: "pointer" }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "320px",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                style={{
                  objectFit: "cover",
                }}
              />
            </div>

            <h3 style={{ marginTop: "10px" }}>{item.title}</h3>
            <p style={{ color: "#c8a96e" }}>{item.cat}</p>
          </div>
        ))}
      </div>
        <Lightbox
          isOpen={isOpen}
          image={selectedImage}
          title={selectedTitle}
          onClose={() => setIsOpen(false)}
          onNext={nextPhoto}
          onPrev={prevPhoto}
          counter={`${currentIndex + 1} / ${filtered.length}`}
        />
    </section>
  );
}