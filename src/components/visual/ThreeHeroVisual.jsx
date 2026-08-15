import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeHeroVisual() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Skip on very small mobile screens for performance
    if (window.innerWidth < 768) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 4.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const wireframeMat = (color, opacity) =>
      new THREE.MeshBasicMaterial({
        color,
        wireframe: true,
        transparent: true,
        opacity,
      });

    // 1. Central Icosahedron
    const sphereGeo = new THREE.IcosahedronGeometry(1.35, 2);
    const sphere = new THREE.Mesh(sphereGeo, wireframeMat(0x4f8ef7, 0.35));
    sphere.position.set(0.2, 0.1, 0);
    scene.add(sphere);

    // 2. Outer Ring / Torus
    const torusGeo = new THREE.TorusGeometry(1.9, 0.04, 12, 48);
    const torus = new THREE.Mesh(torusGeo, wireframeMat(0x8b5cf6, 0.25));
    torus.rotation.x = Math.PI / 3;
    scene.add(torus);

    // 3. Orbiting Tetrahedrons
    const tetra1 = new THREE.Mesh(new THREE.TetrahedronGeometry(0.48), wireframeMat(0x8b5cf6, 0.45));
    tetra1.position.set(-1.6, -1.0, -0.4);
    scene.add(tetra1);

    const tetra2 = new THREE.Mesh(new THREE.TetrahedronGeometry(0.32), wireframeMat(0x06b6d4, 0.4));
    tetra2.position.set(1.7, -0.6, -0.2);
    scene.add(tetra2);

    // 4. Glowing core point
    const corePoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x4f8ef7 })
    );
    corePoint.position.set(0.2, 0.1, 0);
    scene.add(corePoint);

    // Mouse parallax tracking
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animationId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Sphere rotation with smooth mouse influence
      sphere.rotation.x = elapsedTime * 0.12 + mouseY * 0.4;
      sphere.rotation.y = elapsedTime * 0.18 + mouseX * 0.4;

      // Torus counter-rotation
      torus.rotation.z = elapsedTime * 0.15;
      torus.rotation.y = elapsedTime * 0.08;

      // Floating tetrahedrons
      tetra1.rotation.x = elapsedTime * 0.25;
      tetra1.rotation.y = elapsedTime * 0.3;
      tetra1.position.y = -1.0 + Math.sin(elapsedTime * 0.8) * 0.15;

      tetra2.rotation.x = -elapsedTime * 0.2;
      tetra2.rotation.z = elapsedTime * 0.25;
      tetra2.position.y = -0.6 + Math.cos(elapsedTime * 0.9) * 0.18;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] md:min-h-[480px] flex items-center justify-center pointer-events-none select-none relative"
    >
      {/* Decorative Glow Layer behind Three.js */}
      <div className="absolute w-72 h-72 rounded-full bg-cyber-blue/15 blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute w-56 h-56 rounded-full bg-cyber-purple/15 blur-3xl -z-10 pointer-events-none translate-x-12 translate-y-12"></div>
    </div>
  );
}
