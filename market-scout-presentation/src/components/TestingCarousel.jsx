// src/components/TestingCarousel.jsx
import { useState } from "react";
import "./TestingCarousel.css";

import img1 from "../assets/testing/test1.jpeg";
import img2 from "../assets/testing/test2.jpeg";
import img3 from "../assets/testing/test3.jpeg";
import img4 from "../assets/testing/test4.jpeg";
import img5 from "../assets/testing/test5.jpeg";
import img6 from "../assets/testing/test6.jpeg";

const images = [img1, img2, img3, img4, img5, img6];

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" aria-hidden="true">
      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" width="16" height="16" aria-hidden="true">
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TestingCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent(c => (c === images.length - 1 ? 0 : c + 1));

  return (
    <div className="carousel">

      <div className="carousel__stage" role="region" aria-label="Testing gallery">

        <img
          key={current}
          src={images[current]}
          alt={`Testing screenshot ${current + 1} of ${images.length}`}
          className="carousel__image"
        />

        <button
          className="carousel__btn carousel__btn--prev"
          onClick={prev}
          aria-label="Previous image"
        >
          <ChevronLeftIcon />
        </button>

        <button
          className="carousel__btn carousel__btn--next"
          onClick={next}
          aria-label="Next image"
        >
          <ChevronRightIcon />
        </button>

        <div className="carousel__counter" aria-live="polite" aria-atomic="true">
          {current + 1} / {images.length}
        </div>

      </div>

      <div className="carousel__dots" role="tablist" aria-label="Gallery navigation">
        {images.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to image ${i + 1}`}
            className={`carousel__dot${i === current ? " carousel__dot--active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      <p className="carousel__caption">
        Live concurrent-user testing session conducted during performance validation.
      </p>

    </div>
  );
}