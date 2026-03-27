import React from "react";
import "./App.css";


function ImageCard({ url, title, description }) {
  return (
    <>
      <div className="card">
        <img src={url} alt={title} />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </>
  );
}


function App() {
  // Image Data Array
  const images = [
    {
      id: 1,
      url: "https://picsum.photos/300/200?random=1",
      title: "nature",
      description: "Beautiful scenery",
    },

    {
      id: 2,
      url: "https://picsum.photos/300/200?random=5",
      title: "palce",
      description: "beautifull one"
    },


    {
      id: 3,
      url: "https://picsum.photos/300/200?random=2",
      title: "Nature beauty",
      description: "Mountain view",
    },

    {
      id: 4,
      url: "https://picsum.photos/300/200?random=2",
      title: "Nature beauty",
      description: "Mountain view",
    },

    {
      id: 5,
      url: "https://picsum.photos/300/200?random=2",
      title: "Nature beauty",
      description: "Mountain view",
    },

    {
      id: 6,
      url: "https://picsum.photos/300/200?random=2",
      title: "Nature beauty",
      description: "Mountain view",
    },

    {
      id: 7,
      url: "https://picsum.photos/300/200?random=3",
      title: "Nature flower ",
      description: "Forest vibes",
    },
    {
      id: 8,
      url: "https://picsum.photos/300/200?random=4",
      title: "Nature garden",
      description: "Ocean beauty",
    },
  ];

  return (
    <>
      <h1 style={{ textAlign: "center" }}>📸 Image Gallery</h1>

      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            url={img.url}
            title={img.title}
            description={img.description}
          />
        ))}
      </div>
    </>
  );
}

export default App;