// src/components/Matematicas/Geometry3D.tsx
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { motion } from "framer-motion";

type ShapeId = "cubo" | "esfera" | "piramide" | "cilindro" | "prisma";

interface ShapeInfo {
  id: ShapeId;
  nombre: string;
  descripcion: string;
  caras: number | string;
  aristas: number | string;
  vertices: number | string;
  color: number;
}

const SHAPES: ShapeInfo[] = [
  {
    id: "cubo",
    nombre: "Cubo",
    descripcion:
      "Todos sus lados son cuadrados iguales. Ideal para introducir volumen y simetría.",
    caras: 6,
    aristas: 12,
    vertices: 8,
    color: 0x3b82f6,
  },
  {
    id: "esfera",
    nombre: "Esfera",
    descripcion:
      "Figura redonda como una pelota. No tiene vértices ni aristas definidos.",
    caras: "Superficie curva",
    aristas: 0,
    vertices: 0,
    color: 0x10b981,
  },
  {
    id: "piramide",
    nombre: "Pirámide (base cuadrada)",
    descripcion:
      "Tiene una base cuadrada y caras triangulares que se unen en un vértice superior.",
    caras: 5,
    aristas: 8,
    vertices: 5,
    color: 0xf97316,
  },
  {
    id: "cilindro",
    nombre: "Cilindro",
    descripcion:
      "Dos bases circulares unidas por una superficie curva. Como una lata de gaseosa.",
    caras: "3 (2 planas + 1 curva)",
    aristas: 2,
    vertices: 0,
    color: 0xa855f7,
  },
  {
    id: "prisma",
    nombre: "Prisma triangular",
    descripcion:
      "Dos triángulos paralelos unidos por rectángulos. Útil para estudiar caras paralelas.",
    caras: 5,
    aristas: 9,
    vertices: 6,
    color: 0xec4899,
  },
];

function createGeometry(id: ShapeId): THREE.BufferGeometry {
  switch (id) {
    case "cubo":
      return new THREE.BoxGeometry(1.6, 1.6, 1.6);
    case "esfera":
      return new THREE.SphereGeometry(1.4, 48, 32);
    case "piramide": {
      const geom = new THREE.ConeGeometry(1.5, 2.2, 4);
      geom.rotateY(Math.PI / 4);
      return geom;
    }
    case "cilindro":
      return new THREE.CylinderGeometry(1.1, 1.1, 2.2, 40);
    case "prisma": {
      const shape = new THREE.Shape();
      shape.moveTo(0, 1);
      shape.lineTo(-1, -1);
      shape.lineTo(1, -1);
      shape.lineTo(0, 1);

      const extrude = new THREE.ExtrudeGeometry(shape, {
        depth: 1.6,
        bevelEnabled: false,
      });
      extrude.center();
      return extrude;
    }
    default:
      return new THREE.BoxGeometry(1, 1, 1);
  }
}

const Geometry3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<ShapeId>("cubo");
  const [info, setInfo] = useState<ShapeInfo>(SHAPES[0]);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 600;
    const height = 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f9ff);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;
    mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.5);
    scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 1.2);
    dir.position.set(4, 6, 4);
    dir.castShadow = true;
    scene.add(dir);

    const baseGeo = new THREE.CircleGeometry(2.8, 64);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      roughness: 0.8,
    });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.rotation.x = -Math.PI / 2;
    base.position.y = -1.4;
    base.receiveShadow = true;
    scene.add(base);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3;
    controls.maxDistance = 8;
    controls.target.set(0, 0, 0);
    controls.update();
    controlsRef.current = controls;

    const initial = SHAPES[0];
    const geom = createGeometry(initial.id);
    const mat = new THREE.MeshStandardMaterial({
      color: initial.color,
      roughness: 0.3,
      metalness: 0.4,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    meshRef.current = mesh;
    scene.add(mesh);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.01;
        meshRef.current.rotation.x += 0.004;
      }
      if (controlsRef.current) controlsRef.current.update();
      if (rendererRef.current && cameraRef.current && sceneRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animate();

    const handleResize = () => {
      const m = mountRef.current;
      if (!m || !cameraRef.current || !rendererRef.current) return;
      const w = m.clientWidth || 600;
      const h = 400;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (rendererRef.current) {
        if (rendererRef.current.domElement.parentElement === mount) {
          mount.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
      }
      if (meshRef.current) {
        meshRef.current.geometry.dispose();
        (meshRef.current.material as THREE.Material).dispose();
      }
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const shape = SHAPES.find((s) => s.id === selectedId)!;
    setInfo(shape);

    if (meshRef.current) {
      scene.remove(meshRef.current);
      meshRef.current.geometry.dispose();
      (meshRef.current.material as THREE.Material).dispose();
      meshRef.current = null;
    }

    const geom = createGeometry(shape.id);
    const mat = new THREE.MeshStandardMaterial({
      color: shape.color,
      roughness: 0.3,
      metalness: 0.4,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    meshRef.current = mesh;
    scene.add(mesh);
  }, [selectedId]);

  const handlePrev = () => {
    const idx = SHAPES.findIndex((s) => s.id === selectedId);
    const nextIndex = (idx - 1 + SHAPES.length) % SHAPES.length;
    setSelectedId(SHAPES[nextIndex].id);
  };

  const handleNext = () => {
    const idx = SHAPES.findIndex((s) => s.id === selectedId);
    const nextIndex = (idx + 1) % SHAPES.length;
    setSelectedId(SHAPES[nextIndex].id);
  };

  return (
    <div className="p-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-lg"
      >
        <div className="text-6xl mb-3">📐</div>
        <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Explorador 3D de Figuras Geométricas
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Gira la figura con el mouse y cambia entre cuerpos geométricos
        </p>
      </motion.div>

      {/* Botones de Figuras */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {SHAPES.map((shape, index) => (
          <motion.button
            key={shape.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedId(shape.id)}
            className={`px-5 py-3 rounded-2xl font-semibold shadow-lg transition-all ${
              selectedId === shape.id
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white scale-110"
                : "bg-white text-slate-700 hover:shadow-xl"
            }`}
          >
            {shape.nombre}
          </motion.button>
        ))}
      </div>

      {/* Visor 3D */}
      <div className="max-w-5xl mx-auto mb-6">
        <div className="flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl flex items-center justify-center shadow-lg hover:shadow-2xl"
          >
            ←
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            ref={mountRef}
            className="flex-1 max-w-3xl h-[400px] rounded-3xl shadow-2xl overflow-hidden border-4 border-white"
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-2xl flex items-center justify-center shadow-lg hover:shadow-2xl"
          >
            →
          </motion.button>
        </div>
      </div>

      {/* Card de Información */}
      <motion.div
        key={info.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-xl border-2 border-blue-200"
      >
        <h2 className="text-3xl font-display font-bold text-blue-600 mb-4">
          {info.nombre}
        </h2>
        <p className="text-slate-700 mb-6 text-lg leading-relaxed">
          {info.descripcion}
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl p-5 text-white text-center shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-4xl font-bold mb-2">{info.caras}</div>
            <div className="text-sm font-semibold opacity-90">Caras</div>
          </div>
          <div className="bg-gradient-to-br from-orange-400 to-red-600 rounded-2xl p-5 text-white text-center shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-4xl font-bold mb-2">{info.aristas}</div>
            <div className="text-sm font-semibold opacity-90">Aristas</div>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-pink-600 rounded-2xl p-5 text-white text-center shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-4xl font-bold mb-2">{info.vertices}</div>
            <div className="text-sm font-semibold opacity-90">Vértices</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Geometry3D;