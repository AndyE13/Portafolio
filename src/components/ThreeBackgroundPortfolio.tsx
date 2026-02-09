import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface FloatingShape {
  mesh: THREE.Mesh;
  speedX: number;
  speedY: number;
  speedZ: number;
  rotationSpeed: number;
}

export function ThreeBackgroundPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    const shapes: FloatingShape[] = [];

    // Create various geometric shapes
    const geometryTypes = [
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.TetrahedronGeometry(0.4, 0),
      new THREE.BoxGeometry(0.4, 0.4, 0.4),
    ];

    for (let i = 0; i < 20; i++) {
      const geometry = geometryTypes[Math.floor(Math.random() * geometryTypes.length)];
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0xa855f7 : 0xffd700,
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      });
      const mesh = new THREE.Mesh(geometry, material);

      mesh.position.x = (Math.random() - 0.5) * 25;
      mesh.position.y = (Math.random() - 0.5) * 25;
      mesh.position.z = (Math.random() - 0.5) * 15;

      const shape: FloatingShape = {
        mesh,
        speedX: (Math.random() - 0.5) * 0.015,
        speedY: (Math.random() - 0.5) * 0.015,
        speedZ: (Math.random() - 0.5) * 0.01,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
      };

      scene.add(mesh);
      shapes.push(shape);
    }

    const animate = () => {
      requestAnimationFrame(animate);

      shapes.forEach((shape) => {
        shape.mesh.position.x += shape.speedX;
        shape.mesh.position.y += shape.speedY;
        shape.mesh.position.z += shape.speedZ;

        shape.mesh.rotation.x += shape.rotationSpeed;
        shape.mesh.rotation.y += shape.rotationSpeed;

        if (Math.abs(shape.mesh.position.x) > 12) shape.speedX *= -1;
        if (Math.abs(shape.mesh.position.y) > 12) shape.speedY *= -1;
        if (Math.abs(shape.mesh.position.z) > 8) shape.speedZ *= -1;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      shapes.forEach((shape) => {
        shape.mesh.geometry.dispose();
        (shape.mesh.material as THREE.Material).dispose();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40"
      style={{ zIndex: 1 }}
    />
  );
}
