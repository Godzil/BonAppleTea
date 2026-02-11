import React, { useEffect, useRef } from 'react';

export interface FireConfig {
  enabled: boolean;
  wind: number; // -3 to 3
  colorMode: 'classic' | 'blue' | 'green' | 'purple';
}

interface FireEffectProps {
  config: FireConfig;
}

export const FireEffect: React.FC<FireEffectProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!config.enabled || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Increased resolution for better text definition
    const fireWidth = 200;
    const fireHeight = 100;
    
    canvas.width = fireWidth;
    canvas.height = fireHeight;

    const firePixels = new Array(fireWidth * fireHeight).fill(0);
    
    // Palettes (RGB tuples)
    const palettes = {
      classic: [
        [7, 7, 7], [31, 7, 7], [47, 15, 7], [71, 15, 7], [87, 23, 7], [103, 31, 7], [119, 31, 7], [143, 39, 7],
        [159, 47, 7], [175, 63, 7], [191, 71, 7], [199, 71, 7], [223, 79, 7], [223, 87, 7], [223, 87, 7], [215, 95, 7],
        [215, 95, 7], [215, 103, 15], [207, 111, 15], [207, 119, 15], [207, 127, 15], [207, 135, 23], [199, 135, 23], [199, 143, 23],
        [199, 151, 31], [191, 159, 31], [191, 159, 31], [191, 167, 39], [191, 167, 39], [191, 175, 47], [183, 175, 47], [183, 183, 47],
        [183, 183, 55], [207, 207, 111], [223, 223, 159], [239, 239, 199], [255, 255, 255]
      ],
      blue: [
        [7, 7, 7], [7, 7, 31], [7, 15, 47], [7, 15, 71], [7, 23, 87], [7, 31, 103], [7, 31, 119], [7, 39, 143],
        [7, 47, 159], [7, 63, 175], [7, 71, 191], [7, 71, 199], [7, 79, 223], [7, 87, 223], [7, 87, 223], [7, 95, 215],
        [7, 95, 215], [15, 103, 215], [15, 111, 207], [15, 119, 207], [15, 127, 207], [23, 135, 207], [23, 135, 199], [23, 143, 199],
        [31, 151, 199], [31, 159, 191], [31, 159, 191], [39, 167, 191], [39, 167, 191], [47, 175, 191], [47, 175, 183], [47, 183, 183],
        [55, 183, 183], [111, 207, 207], [159, 223, 223], [199, 239, 239], [255, 255, 255]
      ],
      green: [
        [0, 7, 0], [0, 25, 0], [0, 45, 0], [0, 65, 0], [0, 85, 0], [0, 105, 0], [0, 125, 0], [0, 145, 0],
        [10, 165, 10], [20, 175, 20], [30, 185, 30], [40, 195, 40], [50, 205, 50], [60, 215, 60], [70, 225, 70], [80, 235, 80],
        [90, 245, 90], [100, 255, 100], [110, 255, 110], [120, 255, 120], [130, 255, 130], [140, 255, 140], [150, 255, 150], [160, 255, 160],
        [170, 255, 170], [180, 255, 180], [190, 255, 190], [200, 255, 200], [210, 255, 210], [220, 255, 220], [230, 255, 230], [240, 255, 240],
        [245, 255, 245], [250, 255, 250], [255, 255, 255], [255, 255, 255], [255, 255, 255]
      ],
      purple: [
        [7, 0, 7], [25, 0, 25], [45, 0, 45], [65, 0, 65], [85, 0, 85], [105, 0, 105], [125, 0, 125], [145, 0, 145],
        [165, 10, 165], [175, 20, 175], [185, 30, 185], [195, 40, 195], [205, 50, 205], [215, 60, 215], [225, 70, 225], [235, 80, 235],
        [245, 90, 245], [255, 100, 255], [255, 110, 255], [255, 120, 255], [255, 130, 255], [255, 140, 255], [255, 150, 255], [255, 160, 255],
        [255, 170, 255], [255, 180, 255], [255, 190, 255], [255, 200, 255], [255, 210, 255], [255, 220, 255], [255, 230, 255], [255, 240, 255],
        [255, 245, 255], [255, 250, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255]
      ]
    };

    const currentPalette = palettes[config.colorMode];
    const imageData = ctx.createImageData(fireWidth, fireHeight);

    // Create Text Mask for Fuel
    // We render the text onto a hidden canvas, then read the pixels to know where to start the fire
    const createFuelMask = () => {
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = fireWidth;
        maskCanvas.height = fireHeight;
        const maskCtx = maskCanvas.getContext('2d');
        if (!maskCtx) return [];

        maskCtx.fillStyle = '#000000';
        maskCtx.fillRect(0, 0, fireWidth, fireHeight);
        
        maskCtx.font = '900 32px sans-serif'; // Bold and large enough to be a good source
        maskCtx.textAlign = 'center';
        maskCtx.textBaseline = 'middle';
        maskCtx.fillStyle = '#FFFFFF';
        // Position slightly lower than center to allow flames to rise up behind text
        maskCtx.fillText('Bone Apple Tea', fireWidth / 2, fireHeight / 2 + 15);

        const imgData = maskCtx.getImageData(0, 0, fireWidth, fireHeight);
        const data = imgData.data;
        const indices = [];

        // Check alpha or brightness to determine if pixel is part of text
        for (let i = 0; i < data.length; i += 4) {
            if (data[i] > 100) { // If red channel is bright enough
                indices.push(i / 4);
            }
        }
        return indices;
    };

    const fuelIndices = createFuelMask();
    let animationFrameId: number;

    const calculateFirePropagation = () => {
      // 1. Ignite the Fuel (The Text)
      for (const idx of fuelIndices) {
          // Randomly ignite pixels within the text shape
          if (Math.random() > 0.15) { 
             firePixels[idx] = 36;
          }
      }

      // 2. Propagate Fire
      for (let x = 0; x < fireWidth; x++) {
        for (let y = 1; y < fireHeight; y++) {
          const srcIndex = y * fireWidth + x;
          const pixelIntensity = firePixels[srcIndex];

          if (pixelIntensity === 0) {
            firePixels[srcIndex - fireWidth] = 0;
          } else {
            // Randomness + Wind
            const rand = Math.floor(Math.random() * 3.0);
            const decay = Math.floor(Math.random() * 2);
            
            // Allow wind to affect horizontal spread
            const dstIndex = srcIndex - fireWidth + 1 - rand + config.wind;
            
            if (dstIndex >= 0 && dstIndex < firePixels.length) {
               // Ensure we don't go below 0
               firePixels[dstIndex] = Math.max(0, pixelIntensity - decay);
            }
          }
        }
      }
    };

    const renderFire = () => {
      for (let i = 0; i < fireWidth * fireHeight; i++) {
        const intensity = firePixels[i];
        const color = currentPalette[intensity] || [0,0,0];
        
        const idx = i * 4;
        imageData.data[idx] = color[0];     // R
        imageData.data[idx + 1] = color[1]; // G
        imageData.data[idx + 2] = color[2]; // B
        
        // Dynamic Alpha for blending
        if (intensity === 0) {
             imageData.data[idx + 3] = 0;
        } else if (intensity < 6) {
             imageData.data[idx + 3] = intensity * 40; 
        } else {
             imageData.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };

    const loop = () => {
      calculateFirePropagation();
      renderFire();
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => cancelAnimationFrame(animationFrameId);
  }, [config]);

  if (!config.enabled) return null;

  return (
    <canvas 
      ref={canvasRef}
      // Enlarged canvas positioned to center the "Text Fire" behind the real text
      // scale-150 makes it big enough to not clip flames at the top
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[140%] h-[200%] pointer-events-none z-0"
      style={{ imageRendering: 'pixelated' }}
    />
  );
};