"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";

export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 60;

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;
    
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const num = i.toString().padStart(4, "0");
      img.src = `/frames/${num}.webp`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setImages(loadedImages);
          // Trigger initial draw once all are loaded
          if (canvasRef.current) {
            canvasRef.current.dispatchEvent(new Event('imagesLoaded'));
          }
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 100,
    mass: 0.5
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

  const renderFrame = (index: number) => {
    if (images.length === 0 || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    const img = images[index];
    if (!img) return;

    requestAnimationFrame(() => {
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      } else {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    });
  };

  useEffect(() => {
    return frameIndex.onChange((latest) => {
      renderFrame(Math.round(latest));
    });
  }, [frameIndex, images]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(frameIndex.get()));
      }
    };
    
    window.addEventListener("resize", handleResize);
    handleResize();

    // Re-render when initially loaded
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('imagesLoaded', handleResize);
    }
    
    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) {
        canvas.removeEventListener('imagesLoaded', handleResize);
      }
    };
  }, [images, frameIndex]);

  return (
    <div className="fixed inset-0 -z-10 bg-[#050510] pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050510]/50 to-[#050510] mix-blend-multiply" />
    </div>
  );
}
