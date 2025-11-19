// src/components/Sociales/GloboTerraqueo.tsx
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { motion } from "framer-motion";

type MarkerId =
  | "colombia"
  | "suramerica"
  | "norteamerica"
  | "europa"
  | "africa"
  | "asia"
  | "oceania"
  | "global";

interface MarkerInfo {
  id: MarkerId;
  name: string;
  description: string;
  lat: number;
  lon: number;
  activity: string;
  emoji: string;
}

const MARKERS: MarkerInfo[] = [
  {
    id: "colombia",
    name: "Colombia",
    lat: 4,
    lon: -74,
    description:
      "Colombia está ubicada en el noroeste de América del Sur. Tiene costas en el océano Pacífico y el mar Caribe, cordillera de los Andes y gran diversidad cultural y natural.",
    activity:
      "Pide a los estudiantes ubicar Colombia en el globo y mencionar con qué océanos limita y en qué continente se encuentra.",
    emoji: "🇨🇴",
  },
  {
    id: "suramerica",
    name: "América del Sur",
    lat: -15,
    lon: -60,
    description:
      "América del Sur incluye países como Colombia, Brasil, Argentina, Perú y Chile. Destaca por la selva amazónica y la cordillera de los Andes.",
    activity:
      "Invita a los estudiantes a nombrar al menos tres países de América del Sur y un elemento natural importante de la región.",
    emoji: "🌎",
  },
  {
    id: "norteamerica",
    name: "América del Norte",
    lat: 40,
    lon: -100,
    description:
      "América del Norte incluye Canadá, Estados Unidos y México, con gran variedad de climas y ciudades importantes.",
    activity:
      "Pide que comparen la ubicación de América del Norte con América del Sur y mencionen un país de cada región.",
    emoji: "🗽",
  },
  {
    id: "europa",
    name: "Europa",
    lat: 50,
    lon: 10,
    description:
      "Europa se encuentra al norte de África y al oeste de Asia. Posee gran riqueza histórica y cultural.",
    activity:
      "Solicita a los estudiantes identificar un país europeo y comentar un aporte cultural o histórico conocido.",
    emoji: "🏰",
  },
  {
    id: "africa",
    name: "África",
    lat: 8,
    lon: 21,
    description:
      "África es el segundo continente más grande. Alberga el Sahara, la sabana y el río Nilo, entre otros.",
    activity:
      "Pregunta qué desierto famoso está en África y en qué parte del continente se encuentra aproximadamente.",
    emoji: "🦁",
  },
  {
    id: "asia",
    name: "Asia",
    lat: 30,
    lon: 100,
    description:
      "Asia es el continente más grande y poblado, con países como China, India y Japón.",
    activity:
      "Pide ubicar Asia y mencionar por qué se dice que es el continente más poblado.",
    emoji: "🏯",
  },
  {
    id: "oceania",
    name: "Oceanía",
    lat: -20,
    lon: 135,
    description:
      "Oceanía incluye Australia, Nueva Zelanda y numerosas islas del Pacífico.",
    activity:
      "Invita a los estudiantes a localizar Australia en el globo y decir con qué océano está rodeada.",
    emoji: "🦘",
  },
  {
    id: "global",
    name: "Planeta Tierra",
    lat: 0,
    lon: 0,
    description:
      "La Tierra es nuestro hogar. Este globo permite observar la distribución general de continentes y océanos.",
    activity:
      "Pide que identifiquen cuántos continentes se observan y nombren al menos tres océanos.",
    emoji: "🌍",
  },
];

function latLonToVector3(
  radius: number,
  latDeg: number,
  lonDeg: number
): THREE.Vector3 {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);

  const x = radius * Math.cos(lat) * Math.sin(lon);
  const y = radius * Math.sin(lat);
  const z = radius * Math.cos(lat) * Math.cos(lon);

  return new THREE.Vector3(x, y, z);
}

const GloboTerraqueo: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState<MarkerInfo | null>(
    MARKERS.find((m) => m.id === "colombia") || MARKERS[0]
  );

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const frameRef = useRef<number | null>(null);

  const raycasterRef = useRef<THREE.Raycaster | null>(null);
  const mouseRef = useRef<THREE.Vector2 | null>(null);
  const markerMeshesRef = useRef<{ mesh: THREE.Mesh; info: MarkerInfo }[]>([]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 600;
    const height = 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e27);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 100);
    camera.position.set(0, 0, 8);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const dir = new THREE.DirectionalLight(0xffffff, 1.2);
    dir.position.set(5, 5, 5);
    dir.castShadow = true;
    scene.add(dir);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.7;
    controls.minDistance = 5;
    controls.maxDistance = 12;
    controlsRef.current = controls;

    const globeGroup = new THREE.Group();
    globeGroupRef.current = globeGroup;
    scene.add(globeGroup);

    const radius = 2.2;

    const sphereGeo = new THREE.SphereGeometry(radius, 64, 64);
    const texLoader = new THREE.TextureLoader();

    const earthTexture = texLoader.load(
      "/textures/earth/earth.jpg",
      undefined,
      undefined,
      () => {
        console.warn("No se pudo cargar /textures/earth/earth.jpg");
      }
    );

    const sphereMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.8,
      metalness: 0.1,
    });

    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    globeGroup.add(sphere);

    const wireGeo = new THREE.SphereGeometry(radius + 0.01, 24, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wire);

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    raycasterRef.current = raycaster;
    mouseRef.current = mouse;

    const markerColor = 0xf97316;
    markerMeshesRef.current = [];

    MARKERS.forEach((info) => {
      const pos = latLonToVector3(radius + 0.08, info.lat, info.lon);
      const geo = new THREE.SphereGeometry(0.12, 18, 18);
      const mat = new THREE.MeshBasicMaterial({ color: markerColor });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      mesh.lookAt(pos.clone().multiplyScalar(2));

      globeGroup.add(mesh);
      markerMeshesRef.current.push({ mesh, info });
    });

    const handleClick = (event: MouseEvent) => {
      if (
        !rendererRef.current ||
        !cameraRef.current ||
        !raycasterRef.current ||
        !mouseRef.current
      ) {
        return;
      }

      const rect = rendererRef.current.domElement.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      mouseRef.current.set(x, y);
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

      const meshes = markerMeshesRef.current.map((m) => m.mesh);
      const intersects = raycasterRef.current.intersectObjects(meshes, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        const found = markerMeshesRef.current.find((m) => m.mesh === hit);
        if (found) {
          setSelected(found.info);
        }
      }
    };

    renderer.domElement.addEventListener("click", handleClick);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) controlsRef.current.update();
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animate();

    const handleResize = () => {
      const m = mountRef.current;
      if (!m || !cameraRef.current || !rendererRef.current) return;
      const w = m.clientWidth || 600;
      const h = 420;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("click", handleClick);

      if (frameRef.current) cancelAnimationFrame(frameRef.current);

      if (rendererRef.current) {
        if (rendererRef.current.domElement.parentElement === mount) {
          mount.removeChild(rendererRef.current.domElement);
        }
        rendererRef.current.dispose();
      }

      markerMeshesRef.current = [];

      if (globeGroupRef.current && sceneRef.current) {
        sceneRef.current.remove(globeGroupRef.current);
      }
    };
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <div className="text-6xl mb-3">🌍</div>
        <h1 className="text-4xl font-display font-bold mb-2 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          Globo Terráqueo Interactivo
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Explora el planeta Tierra en 3D. Usa el mouse para girar el globo y haz clic sobre los puntos naranjas
        </p>
      </motion.div>

      {/* Canvas 3D */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        ref={mountRef}
        className="w-full h-[420px] rounded-3xl shadow-2xl overflow-hidden mb-6 bg-gradient-to-br from-slate-900 to-slate-950"
      />

      {/* Card de Información */}
      {selected && (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto bg-gradient-to-br from-white to-orange-50 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 shadow-xl border-2 border-orange-200 dark:border-slate-700"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">{selected.emoji}</div>
            <div>
              <div className="text-xs uppercase text-slate-500 dark:text-slate-400 font-semibold mb-1">
                Región seleccionada
              </div>
              <h2 className="text-3xl font-display font-bold text-orange-600 dark:text-orange-400">
                {selected.name}
              </h2>
            </div>
          </div>
          
          <p className="text-slate-700 dark:text-slate-300 mb-4 text-lg leading-relaxed">
            {selected.description}
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-slate-700 dark:to-slate-800 rounded-2xl p-4 border-l-4 border-blue-500">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">
              💡 Actividad sugerida:
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {selected.activity}
            </p>
          </div>
        </motion.div>
      )}

      {/* Nota informativa */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-4xl mx-auto mt-4 text-center"
      >
        <p className="text-xs text-amber-600 dark:text-amber-400">
          ⚠️ Nota: La ubicación de los puntos es aproximada y con fines didácticos
        </p>
      </motion.div>
    </div>
  );
};

export default GloboTerraqueo;