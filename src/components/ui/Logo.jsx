"use client";

import { useEffect, useRef, useState } from "react";

/**
 * @typedef {Object} LogoProps
 * @property {"white" | "black"} [variant]
 * @property {string} [className]
 * @property {string} [alt]
 * @property {number} [width]
 * @property {number} [height]
 * @property {boolean} ["data-motion-item"]
 */

export default function Logo({
  variant = "white",
  className = "",
  alt = "YZN",
  width,
  height,
  "data-motion-item": dataMotionItem = false,
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if (img.complete) {
      if (img.naturalWidth > 0) {
        setLoaded(true);
      } else {
        setError(true);
      }
    } else {
      const onLoad = () => setLoaded(true);
      const onError = () => setError(true);
      img.addEventListener("load", onLoad);
      img.addEventListener("error", onError);
      return () => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
      };
    }
  }, []);

  const src = variant === "white" ? "/logo-white.jpg" : "/logo-black.jpg";

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${className} transition-opacity duration-300 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
      data-motion-item={dataMotionItem}
      onLoad={() => setLoaded(true)}
      onError={() => setError(true)}
    />
  );
}