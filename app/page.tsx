"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Crosshair,
  Database,
  Droplets,
  Gem,
  Hexagon,
  Layers,
  Map,
  Mountain,
  Pickaxe,
  Scale,
  Shield,
  Zap,
} from "lucide-react";

// --- Types (keeps this page strict TypeScript-compatible) ---
type MineralComposition = {
  rock: string;
  mass: string;
  percentage: number;
  color: string;
};

type FormationStats = {
  depth: string;
  mass: string;
  porosity: string;
  permeability: string;
  density: string;
  economic: string;
  stability: string;
};

type Formation = {
  name: string;
  type: string;
  stats: FormationStats;
  composition: MineralComposition[];
  pros: string[];
  cons: string[];
};

type Region = {
  id: string;
  name: string;
  description: string;
  topography: string;
  formations: Formation[];
};

// --- HYPOTHETICAL GEOLOGY DATA: 400m ENCLOSED BASIN & SURROUNDINGS ---
const REGIONS: Region[] = [
  {
    id: "basin_floor",
    name: "Central Sedimentary Basin Floor",
    description:
      "The massive 100,000 sq km foundation of the 400m plateau. Formed by millions of years of trapped Himalayan erosion compressing into a flat, hyper-dense sedimentary bowl.",
    topography:
      "Perfectly flat terrain spanning hundreds of kilometers. The porous nature of the upper layers acts as a gigantic sponge for the trapped monsoon, creating the largest subterranean freshwater aquifer on Earth.",
    formations: [
      {
        name: "Neo-Brahmaputra Sandstone & Shale",
        type: "Sedimentary",
        stats: {
          depth: "0m to -4,500m",
          mass: "8,500 Gigatons (Gt)",
          porosity: "High (22-28%)",
          permeability: "Excellent (Aquifer Grade)",
          density: "2.45 g/cm³",
          economic: "Subterranean Aquifers, Deep Natural Gas",
          stability: "Moderate (Maglev piling required)",
        },
        composition: [
          { rock: "Quartz Sandstone", mass: "4,675", percentage: 55, color: "bg-slate-300" },
          { rock: "Feldspathic Arenite", mass: "1,700", percentage: 20, color: "bg-rose-400" },
          {
            rock: "Marine Shale / Mudstone",
            mass: "1,275",
            percentage: 15,
            color: "bg-amber-600",
          },
          { rock: "Bituminous Coal & Organics", mass: "850", percentage: 10, color: "bg-emerald-500" },
        ],
        pros: [
          "Infrastructure: The soft sandstone allows for rapid excavation of underground smart-city utilities and automated transit tunnels.",
          "Resources: Deep shale layers contain immense pockets of natural gas, serving as an energy backup to the hydro-grid.",
          "Hydrology: Filters and stores the violent monsoon rains, creating an infinite, clean water reserve.",
        ],
        cons: [
          "Seismic Liquefaction: Saturated upper sandstone layers act like a liquid during high-magnitude earthquakes.",
          "Weight Limit: Ultra-dense vertical skyscrapers require titanium pylons driven hundreds of meters deep to hit bedrock.",
        ],
      },
    ],
  },
  {
    id: "arunachal_front",
    name: "Arunachal Himalayan Front",
    description:
      "The northern and eastern tectonic walls. Formed by the brutal crushing force of the Indian plate smashing into Eurasia, folding the earth into towering, jagged thrust sheets.",
    topography:
      "Near-vertical cliffs and towering jagged peaks. The rock here has been baked, folded, and crushed into extremely hard, impenetrable crystalline and metamorphic structures.",
    formations: [
      {
        name: "High-Grade Gneiss & White Marble",
        type: "Metamorphic",
        stats: {
          depth: "Surface to -25,000m",
          mass: "45,000 Gigatons (Gt)",
          porosity: "Extremely Low (<2%)",
          permeability: "Impermeable",
          density: "2.85 g/cm³",
          economic: "Premium Marble, Rare Earth Elements",
          stability: "Absolute (Dam-anchoring grade)",
        },
        composition: [
          { rock: "High-Grade Gneiss", mass: "18,000", percentage: 40, color: "bg-slate-100" },
          {
            rock: "Crystalline White Marble",
            mass: "11,250",
            percentage: 25,
            color: "bg-slate-300",
          },
          { rock: "Mica Schist", mass: "11,250", percentage: 25, color: "bg-slate-800" },
          { rock: "Garnet & Heavy Metals", mass: "4,500", percentage: 10, color: "bg-rose-600" },
        ],
        pros: [
          "Hydro-Engineering: This rock is indestructible. It is the perfect anchor point for the 20 GW cascading mega-dams, immune to high-velocity water erosion.",
          "Containment: Forms a watertight bowl, ensuring the basin's water table never leaks out to the surrounding lowlands.",
          "Aesthetics: The massive deposits of pure white marble are quarried for the monumental architecture of the capital cities.",
        ],
        cons: [
          "Infrastructure Barrier: Expanding rail lines out of the basin requires blasting through the hardest rock on the continent.",
          "Zero Aquifer: Holds no water. Peripheral wall-cities must pipe water in from the central sedimentary basin.",
        ],
      },
    ],
  },
  {
    id: "meghalaya_plateau",
    name: "Meghalaya Cratonic Shield",
    description:
      "A rigid, ancient block of the Indian Shield protruding to the south. It is an uplifted plateau of incredibly old igneous rock topped with highly soluble limestone.",
    topography:
      "A towering, sheer plateau. The top is riddled with deep limestone gorges, massive cave networks (Karst topography), and plunging waterfalls dropping into the southern plains.",
    formations: [
      {
        name: "Shillong Granite & Sylhet Limestone",
        type: "Igneous Basement & Sedimentary Top",
        stats: {
          depth: "+1500m down to -30,000m",
          mass: "12,400 Gigatons (Gt)",
          porosity: "Variable (Caves to Solid Rock)",
          permeability: "High (Karst conduits)",
          density: "2.70 g/cm³",
          economic: "Uranium, Coal, Cement Production",
          stability: "Dual-Nature (Solid base, fragile surface)",
        },
        composition: [
          { rock: "Plutonic Granite (Shillong)", mass: "7,440", percentage: 60, color: "bg-pink-300" },
          { rock: "Sylhet Limestone (CaCO3)", mass: "3,720", percentage: 30, color: "bg-slate-400" },
          { rock: "Sillimanite-bearing Gneiss", mass: "620", percentage: 5, color: "bg-cyan-600" },
          { rock: "Sub-bituminous Coal / Uranium", mass: "620", percentage: 5, color: "bg-amber-800" },
        ],
        pros: [
          "Nuclear Fuel: The granite basement holds significant veins of Uranium, providing a secondary high-density energy source.",
          "Construction Hub: The 3,700+ Gigatons of limestone provide infinite raw material for the high-grade cement needed to build the 400m basin infrastructure.",
          "Natural Bunkers: The massive limestone cave systems are easily converted into highly secure, naturally cooled subterranean data centers.",
        ],
        cons: [
          "Karst Sinkholes: The limestone surface is highly unstable for heavy infrastructure; acidic rain dissolves the rock, creating sudden sinkholes.",
          "Toxic Runoff: Mining the coal and uranium beds risks contaminating the pristine water tables dropping into the southern plains.",
        ],
      },
    ],
  },
  {
    id: "tripura_chittagong",
    name: "Tripura-Chittagong Fold & Feni Delta",
    description:
      "Stretching south from the basin down the Feni River into Bangladesh. A series of parallel, corrugated mountain ridges (anticlines) and valleys (synclines) formed by sedimentary buckling.",
    topography:
      "A wavy, rippled landscape of long, north-south oriented ridges. The Feni River cuts aggressively through these soft sedimentary folds, creating deep mud-banks and localized mud volcanoes before hitting the Bay of Bengal.",
    formations: [
      {
        name: "Surma Mudstone & Tipam Sandstone",
        type: "Sedimentary (Folded)",
        stats: {
          depth: "0m to -8,000m",
          mass: "5,500 Gigatons (Gt)",
          porosity: "Moderate (15-20%)",
          permeability: "Variable (Directional)",
          density: "2.35 g/cm³",
          economic: "Massive Gas Reserves, Clay",
          stability: "Low (Prone to massive landslides)",
        },
        composition: [
          { rock: "Tipam Sandstone", mass: "2,475", percentage: 45, color: "bg-amber-500" },
          { rock: "Surma Marine Mudstone", mass: "2,200", percentage: 40, color: "bg-slate-700" },
          { rock: "Siltstone", mass: "550", percentage: 10, color: "bg-rose-900" },
          { rock: "Hydrocarbon-bearing Shale", mass: "275", percentage: 5, color: "bg-cyan-400" },
        ],
        pros: [
          'Energy Traps: The "folded" nature of the rock creates perfect structural domes (anticlines) that trap billions of cubic meters of natural gas.',
          "Agricultural Terracing: The softer mudstones erode into incredibly fertile, mineral-rich soils perfectly suited for high-yield terraced farming along the Feni River.",
          "Clay Extraction: The expansive mudstone layers provide raw material for advanced ceramics and industrial sealants.",
        ],
        cons: [
          "Landslide Threat: The steep, soft mudstone ridges become critically unstable during the monsoon, threatening any linear infrastructure.",
          "Mud Volcanoes: Highly pressurized gas escaping through the soft shale creates unpredictable, destructive mud eruptions along the Chittagong tracts.",
        ],
      },
    ],
  },
  {
    id: "sky_islands",
    name: "Basin Sky Island Intrusions",
    description:
      "Isolated 2,000m high mountain peaks scattered randomly across the flat 400m central plateau. Ancient magma chambers exposed by millions of years of erosion.",
    topography:
      "Monolithic, sheer rock spires rising straight out of the flat plains. They catch the clouds, creating constant rings of dense fog and isolated alpine ecosystems at their summits.",
    formations: [
      {
        name: "Plutonic Granite Monoliths",
        type: "Igneous (Intrusive)",
        stats: {
          depth: "+2000m to Core",
          mass: "25 Gigatons (Gt) per Island",
          porosity: "Solid (0.5%)",
          permeability: "Fracture-only",
          density: "2.75 g/cm³",
          economic: "Geothermal Energy, Premium Stone",
          stability: "Extreme (Bunker Grade)",
        },
        composition: [
          { rock: "Alkali Granite", mass: "11.25", percentage: 45, color: "bg-pink-300" },
          { rock: "Quartzite Intrusions", mass: "8.75", percentage: 35, color: "bg-slate-200" },
          { rock: "Plagioclase Feldspar", mass: "3.75", percentage: 15, color: "bg-slate-400" },
          { rock: "Amphibolite", mass: "1.25", percentage: 5, color: "bg-emerald-800" },
        ],
        pros: [
          'Strategic Command: The solid granite interior is hollowed out to house the "Secret 5 GW Dam" and emergency servers, protected from bunker-busters.',
          "Geothermal Tap: Deep fractures act as conduits for Earth's heat, allowing for localized geothermal power stations.",
          "Aesthetics: The primary source of the premium black and speckled granite used in the capital's glassmorphic architecture.",
        ],
        cons: [
          "Radioactivity: Natural decay of trace uranium inside the granite requires heavy ventilation for deep-mountain installations.",
          "Rain Shadow: The solid mass forces monsoon clouds upward, causing violent, localized storms on the windward faces of the monoliths.",
        ],
      },
    ],
  },
];

// --- 3D SUBTERRANEAN BACKGROUND ---
type ThreePositionAttribute = {
  count: number;
  getX: (i: number) => number;
  getY: (i: number) => number;
  setZ: (i: number, z: number) => void;
  setXYZ: (i: number, x: number, y: number, z: number) => void;
  needsUpdate: boolean;
};

type ThreeGeometry = {
  attributes: {
    position: ThreePositionAttribute;
  };
  computeVertexNormals: () => void;
};

type ThreeVector3 = {
  x: number;
  y: number;
  z: number;
  fromBufferAttribute: (attr: ThreePositionAttribute, index: number) => void;
};

type ThreeCamera = {
  aspect: number;
  updateProjectionMatrix: () => void;
  position: {
    set: (x: number, y: number, z: number) => void;
  };
  lookAt: (x: number, y: number, z: number) => void;
};

type ThreeRenderer = {
  domElement: HTMLCanvasElement;
  setSize: (w: number, h: number) => void;
  setPixelRatio: (ratio: number) => void;
  render: (scene: ThreeScene, camera: ThreeCamera) => void;
};

type ThreeMesh = {
  rotation: { x: number; z: number };
  geometry: { attributes: { position: ThreePositionAttribute } };
};

type ThreeScene = {
  fog?: unknown;
  add: (obj: ThreeMesh) => void;
};

type ThreeModule = {
  Scene: new () => ThreeScene;
  FogExp2: new (color: number, density: number) => unknown;
  PerspectiveCamera: new (
    fov: number,
    aspect: number,
    near: number,
    far: number
  ) => ThreeCamera;
  WebGLRenderer: new (opts: { alpha: boolean; antialias: boolean }) => ThreeRenderer;
  PlaneGeometry: new (w: number, h: number, segW: number, segH: number) => ThreeGeometry;
  Vector3: new () => ThreeVector3;
  MeshBasicMaterial: new (opts: {
    color: number;
    wireframe: boolean;
    transparent: boolean;
    opacity: number;
  }) => unknown;
  Mesh: new (geometry: ThreeGeometry, material: unknown) => ThreeMesh;
};

const ThreeJSBackground = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let scene: ThreeScene | undefined;
    let camera: ThreeCamera | undefined;
    let renderer: ThreeRenderer | undefined;
    let mesh: ThreeMesh | undefined;
    let animationId: number | undefined;

    const mount = mountRef.current;
    if (!mount) return;

    const SCRIPT_ID = "threejs-r128";

    const loadThreeFromWindow = (): ThreeModule | undefined => {
      const win = window as unknown as { THREE?: ThreeModule };
      return win.THREE;
    };

    const start = (THREE: ThreeModule) => {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x020617, 0.002);

      camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.set(0, 15, 60);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      mount.appendChild(renderer.domElement);

      // Geologic/Crystalline terrain
      const geometry = new THREE.PlaneGeometry(300, 300, 60, 60);
      const positionAttribute = geometry.attributes.position;
      const vertex = new THREE.Vector3();

      for (let i = 0; i < positionAttribute.count; i++) {
        vertex.fromBufferAttribute(positionAttribute, i);
        // Sharper, more crystalline math for rock formations
        vertex.z =
          Math.abs(Math.sin(vertex.x * 0.05) * Math.cos(vertex.y * 0.05) * 8) +
          Math.sin(vertex.x * 0.1) * 2;
        positionAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
      }
      geometry.computeVertexNormals();

      const material = new THREE.MeshBasicMaterial({
        color: 0x06b6d4, // Cyan/Teal crystalline vibe
        wireframe: true,
        transparent: true,
        opacity: 0.15,
      });

      mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = -Math.PI / 2.2;
      scene.add(mesh);

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        if (!mesh || !renderer || !scene || !camera) return;
        mesh.rotation.z += 0.0005;

        const positions = mesh.geometry.attributes.position;
        const time = Date.now() * 0.0005;
        for (let i = 0; i < positions.count; i++) {
          const x = positions.getX(i);
          const y = positions.getY(i);
          // Slow undulating tectonic shift
          const z =
            Math.abs(Math.sin(x * 0.05 + time) * Math.cos(y * 0.05 + time) * 8) +
            Math.sin(x * 0.1 - time * 0.5) * 2;
          positions.setZ(i, z);
        }
        positions.needsUpdate = true;
        renderer.render(scene, camera);
      };

      animate();
    };

    // Load three.js once, then start.
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    const three = loadThreeFromWindow();
    if (existing && three) {
      start(three);
    } else if (existing) {
      existing.addEventListener(
        "load",
        () => {
          const loaded = loadThreeFromWindow();
          if (loaded) start(loaded);
        },
        { once: true }
      );
    } else {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      script.onload = () => {
        const loaded = loadThreeFromWindow();
        if (loaded) start(loaded);
      };
      document.body.appendChild(script);
    }

    const handleResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationId) cancelAnimationFrame(animationId);
      if (renderer?.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen"
    />
  );
};

// --- COMPOSITION GRAPH COMPONENT ---
const MineralCompositionGraph = ({ composition }: { composition: MineralComposition[] }) => {
  return (
    <div className="bg-slate-900/50 rounded-xl p-5 border border-cyan-500/10 mt-6">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
        <Gem className="w-4 h-4 text-cyan-400" /> Specific Rock Mass Breakdown
      </h4>

      {/* Stacked Bar */}
      <div className="w-full h-8 flex rounded-md overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.15)] mb-4">
        {composition.map((mineral, i) => (
          <div
            key={i}
            className={`h-full ${mineral.color} transition-all duration-500 hover:brightness-110 flex items-center justify-center`}
            style={{ width: `${mineral.percentage}%` }}
            title={`${mineral.rock}: ${mineral.mass} Gt (${mineral.percentage}%)`}
          >
            {mineral.percentage > 10 && (
              <span className="text-[10px] font-black text-slate-900 mix-blend-overlay px-1 text-center leading-none">
                {mineral.percentage}%
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {composition.map((mineral, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
          >
            <div
              className={`w-4 h-4 rounded-sm ${mineral.color} shadow-sm flex-shrink-0`}
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-200">{mineral.rock}</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-black text-cyan-300">{mineral.mass} Gt</span>
                <span className="text-[10px] text-slate-500">({mineral.percentage}% of total)</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- DATA CONSOLE COMPONENT ---
const GeologyConsole = ({ formation }: { formation: Formation }) => {
  return (
    <div className="relative p-6 rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-cyan-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] overflow-hidden group hover:border-cyan-500/40 transition-colors duration-500">
      <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none group-hover:bg-cyan-500/10 transition-colors duration-700" />

      <div className="flex flex-wrap justify-between items-start gap-4 mb-6 relative z-10">
        <div>
          <h3 className="text-2xl font-black text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-cyan-400" />
            {formation.name}
          </h3>
          <div className="inline-flex items-center gap-2 px-3 py-1 mt-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold tracking-widest uppercase">
            Rock Type: {formation.type}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        {/* Left Column: Stats */}
        <div className="lg:col-span-6">
          {/* Tonnage / Mass Highlight */}
          <div className="mb-4 bg-gradient-to-r from-cyan-500/20 to-transparent border-l-4 border-cyan-400 p-4 rounded-r-xl">
            <span className="text-[10px] uppercase text-cyan-200 font-bold flex items-center gap-2 mb-1">
              <Scale className="w-4 h-4" /> Estimated Formation Mass
            </span>
            <div className="text-xl font-black text-white tracking-tight">{formation.stats.mass}</div>
          </div>

          {/* Geologic Metrics Grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col justify-center hover:bg-white/10 transition-colors">
              <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
                <Crosshair className="w-3 h-3 text-rose-400" /> Depth
              </span>
              <div className="text-xs text-white font-medium">{formation.stats.depth}</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5 flex flex-col justify-center hover:bg-white/10 transition-colors">
              <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
                <Hexagon className="w-3 h-3 text-cyan-400" /> Porosity
              </span>
              <div className="text-xs text-white font-medium">{formation.stats.porosity}</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
              <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
                <Droplets className="w-3 h-3 text-blue-400" /> Permeability
              </span>
              <div className="text-xs text-white font-medium">{formation.stats.permeability}</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
              <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
                <Activity className="w-3 h-3 text-emerald-400" /> Density
              </span>
              <div className="text-xs text-white font-medium">{formation.stats.density}</div>
            </div>
            <div className="bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors col-span-2">
              <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
                <Shield className="w-3 h-3 text-indigo-400" /> Structural Stability
              </span>
              <div className="text-xs text-white font-medium">{formation.stats.stability}</div>
            </div>
          </div>

          <MineralCompositionGraph composition={formation.composition} />
        </div>

        {/* Right Column: Impacts & Lore */}
        <div className="lg:col-span-6 space-y-4 flex flex-col">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 mb-2">
            <span className="text-[10px] uppercase text-slate-400 font-bold flex items-center gap-1 mb-1">
              <Database className="w-3 h-3 text-amber-400" /> Economic Yield
            </span>
            <div className="text-sm font-bold text-amber-200">{formation.stats.economic}</div>
          </div>

          <div className="bg-cyan-500/5 border border-cyan-500/10 rounded-xl p-5 flex-1">
            <h4 className="text-cyan-400 text-xs font-bold flex items-center gap-2 mb-4 uppercase tracking-widest">
              <Zap className="w-4 h-4" /> Strategic Advantages
            </h4>
            <ul className="space-y-4">
              {formation.pros.map((pro, i) => (
                <li
                  key={i}
                  className="text-slate-300 text-sm flex items-start gap-3 leading-relaxed"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <span
                    dangerouslySetInnerHTML={{
                      __html: pro.replace(
                        /^([^:]+):/,
                        '<strong class="text-white">$1:</strong>'
                      ),
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-5">
            <h4 className="text-rose-400 text-xs font-bold flex items-center gap-2 mb-4 uppercase tracking-widest">
              <Activity className="w-4 h-4" /> Geological Hazards
            </h4>
            <ul className="space-y-4">
              {formation.cons.map((con, i) => (
                <li
                  key={i}
                  className="text-slate-300 text-sm flex items-start gap-3 leading-relaxed"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                  <span
                    dangerouslySetInnerHTML={{
                      __html: con.replace(
                        /^([^:]+):/,
                        '<strong class="text-white">$1:</strong>'
                      ),
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  const [activeRegion, setActiveRegion] = useState<Region>(REGIONS[0]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans overflow-x-hidden selection:bg-cyan-500/30 relative pb-20">
      <ThreeJSBackground />

      <header className="relative z-20 border-b border-white/5 bg-[#020617]/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center shadow-[0_0_25px_rgba(6,182,212,0.3)] border border-cyan-400/20">
              <Pickaxe className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight">
                Project Lithos
              </h1>
              <p className="text-[10px] text-cyan-400 font-bold tracking-widest uppercase">
                Fortress Assam • Geological Expansion
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Nav */}
        <div className="xl:col-span-3 space-y-4">
          <div className="space-y-2 sticky top-28">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-2 mb-4 flex items-center gap-2">
              <Map className="w-4 h-4" /> Survey Zones
            </h3>
            {REGIONS.map((region) => (
              <button
                key={region.id}
                onClick={() => setActiveRegion(region)}
                className={`w-full text-left px-5 py-4 rounded-xl transition-all duration-400 border flex flex-col gap-1 group ${
                  activeRegion.id === region.id
                    ? "bg-cyan-500/10 border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)] text-white"
                    : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold text-sm tracking-wide leading-tight pr-2">
                    {region.name}
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-500 flex-shrink-0 ${
                      activeRegion.id === region.id
                        ? "bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)] scale-100"
                        : "bg-transparent scale-0"
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Content */}
        <div className="xl:col-span-9 space-y-8">
          {/* Header Card */}
          <div className="bg-gradient-to-br from-slate-900 to-[#020617] border border-white/10 p-8 rounded-2xl relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
            <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
              {activeRegion.name}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-3xl">
              {activeRegion.description}
            </p>

            <div className="mt-6 p-5 bg-white/5 border border-white/10 rounded-xl border-l-4 border-l-cyan-500 backdrop-blur-sm">
              <h4 className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                <Mountain className="w-4 h-4" /> Topographical Interface
              </h4>
              <p className="text-slate-200 text-sm leading-relaxed font-medium">
                {activeRegion.topography}
              </p>
            </div>
          </div>

          {/* Formations Iteration */}
          <div className="space-y-6">
            {activeRegion.formations.map((formation, idx) => (
              <GeologyConsole key={idx} formation={formation} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
