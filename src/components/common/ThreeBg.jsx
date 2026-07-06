'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    
    // Smooth camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      1,
      1000
    );
    camera.position.z = 250;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- Create Particle Wave ---
    const numParticlesX = 45;
    const numParticlesY = 45;
    const numParticles = numParticlesX * numParticlesY;
    const separation = 15;

    const positions = new Float32Array(numParticles * 3);
    const colors = new Float32Array(numParticles * 3);

    // Color theme interpolation: Red (#ef4444) to Royal Blue (#2563eb)
    const color1 = new THREE.Color('#ef4444'); // primary red
    const color2 = new THREE.Color('#2563eb'); // secondary royal blue
    const colorTemp = new THREE.Color();

    let index = 0;
    for (let ix = 0; ix < numParticlesX; ix++) {
      for (let iy = 0; iy < numParticlesY; iy++) {
        // Center the grid coordinates
        const x = ix * separation - (numParticlesX * separation) / 2;
        const y = iy * separation - (numParticlesY * separation) / 2;
        
        positions[index] = x;
        positions[index + 1] = y;
        positions[index + 2] = 0;

        // Interpolate colors based on coordinates to create a gradient
        const ratio = (ix + iy) / (numParticlesX + numParticlesY);
        colorTemp.lerpColors(color1, color2, ratio);
        
        colors[index] = colorTemp.r;
        colors[index + 1] = colorTemp.g;
        colors[index + 2] = colorTemp.b;

        index += 3;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom circular particle look (canvas point mask)
    const material = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Subtle ambient lighting to blend
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // --- Interactive Mouse Movement ---
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.15;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.15;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // --- Handle Resize ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    let animationFrameId;
    let count = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      count += 0.02;

      // Access particle positions
      const positionsAttr = geometry.attributes.position.array;

      let pIdx = 0;
      for (let ix = 0; ix < numParticlesX; ix++) {
        for (let iy = 0; iy < numParticlesY; iy++) {
          // Dynamic sine-wave motion for Z coordinate
          positionsAttr[pIdx + 2] =
            Math.sin(ix * 0.15 + count) * 20 +
            Math.sin(iy * 0.15 + count) * 20;
          pIdx += 3;
        }
      }

      // Tell Three.js positions changed
      geometry.attributes.position.needsUpdate = true;

      // Damp mouse rotation inertia for silky smooth lag
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      particles.rotation.x = mouseY * 0.003;
      particles.rotation.y = mouseX * 0.003;

      renderer.render(scene, camera);
    };

    animate();

    // --- Clean Up ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      // Clean geometry & WebGL memories
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-30 w-full h-full pointer-events-none select-none bg-slate-950"
      style={{ mixBlendingMode: 'screen' }}
    />
  );
}
