import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Sparkles, RotateCw, Eye, Layers, ChevronDown, ChevronUp } from 'lucide-react';

interface ThreeCareerSceneProps {
  className?: string;
  interactive?: boolean;
}

export const ThreeCareerScene: React.FC<ThreeCareerSceneProps> = ({
  className = '',
  interactive = true,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeLayer, setActiveLayer] = useState<'all' | 'vectors' | 'salary' | 'ats'>('all');
  const [rotationSpeed, setRotationSpeed] = useState<number>(1);
  const animFrameIdRef = useRef<number>(0);
  const sceneStateRef = useRef({
    targetSpeed: 1,
    activeLayer: 'all',
  });

  // Sync state to mutable ref so animation loop avoids re-instantiation
  useEffect(() => {
    sceneStateRef.current.targetSpeed = rotationSpeed;
    sceneStateRef.current.activeLayer = activeLayer;
  }, [rotationSpeed, activeLayer]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL safely
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060814, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 4.6);
    camera.lookAt(0, 0.1, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 3. Studio Environment Map (procedural RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // 4. Lighting Rig (Warm Key + Cool Fill + Violet Backlight)
    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.2);
    keyLight.position.set(3, 4, 3);
    scene.add(keyLight);

    const fillLight = new THREE.HemisphereLight(0x22d3ee, 0x060814, 1.4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x8b5cf6, 2.0);
    rimLight.position.set(-3, 2, -3);
    scene.add(rimLight);

    // 5. Composite Procedural Model (THREE.Group: 3-12 parts)
    const rootCore = new THREE.Group();
    scene.add(rootCore);

    // Part 1: Central Crystalline Neural Core (Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(0.85, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootCore.add(coreMesh);

    // Part 2: Inner Wireframe Lattice
    const wireGeo = new THREE.IcosahedronGeometry(0.88, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootCore.add(wireMesh);

    // Part 3: Gyroscopic Torus Ring 1 (Electric Blue)
    const ring1Geo = new THREE.TorusGeometry(1.35, 0.024, 16, 80);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.95,
      roughness: 0.1,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    rootCore.add(ring1);

    // Part 4: Gyroscopic Torus Ring 2 (Violet)
    const ring2Geo = new THREE.TorusGeometry(1.6, 0.02, 16, 90);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    rootCore.add(ring2);

    // Part 5: Gyroscopic Torus Ring 3 (Luminous Cyan)
    const ring3Geo = new THREE.TorusGeometry(1.85, 0.018, 16, 100);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      metalness: 0.8,
      roughness: 0.25,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.z = Math.PI / 5;
    rootCore.add(ring3);

    // Part 6-9: Orbiting Career Intelligence Nodes
    const nodeGroup = new THREE.Group();
    rootCore.add(nodeGroup);

    const nodeData = [
      { name: 'Vector AI', color: 0x22d3ee, distance: 1.45, speed: 1.2, scale: 0.15 },
      { name: 'ATS Engine', color: 0x8b5cf6, distance: 1.7, speed: -0.9, scale: 0.14 },
      { name: 'Salary Matrix', color: 0x10b981, distance: 1.95, speed: 1.5, scale: 0.16 },
      { name: 'Voice Coach', color: 0xf59e0b, distance: 1.3, speed: -1.4, scale: 0.13 },
      { name: 'Recruiter Match', color: 0xec4899, distance: 2.1, speed: 0.7, scale: 0.15 },
    ];

    const nodeMeshes: THREE.Mesh[] = [];
    nodeData.forEach((data) => {
      const geo = new THREE.SphereGeometry(data.scale, 20, 20);
      const mat = new THREE.MeshPhysicalMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.5,
        metalness: 0.7,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      nodeGroup.add(mesh);
      nodeMeshes.push(mesh);
    });

    // Part 10: Ground Contact Shadow Disc
    const shadowGeo = new THREE.RingGeometry(0.1, 2.2, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x030712,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.4;
    scene.add(shadowMesh);

    // Part 11: Floating Quantum Dust Particles
    const dustCount = 80;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPositions[i] = (Math.random() - 0.5) * 5;
      dustPositions[i + 1] = (Math.random() - 0.5) * 4;
      dustPositions[i + 2] = (Math.random() - 0.5) * 5;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // 6. Interaction & Mouse Drag Kinematics
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 7. Resize handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 8. Animation Loop with Exponential Damping & THREE.Timer
    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = (timestamp: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      timer.update(timestamp);
      const delta = timer.getDelta();
      const elapsed = timer.getElapsed();
      const speedMultiplier = sceneStateRef.current.targetSpeed;

      // Exponential damping on user drag rotation
      currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 10, delta);
      currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 10, delta);

      rootCore.rotation.x = currentRotX + Math.sin(elapsed * 0.5) * 0.08;
      rootCore.rotation.y = currentRotY + elapsed * 0.35 * speedMultiplier;

      // Gimbal Ring Rotations
      ring1.rotation.z += 0.4 * delta * speedMultiplier;
      ring2.rotation.x += 0.3 * delta * speedMultiplier;
      ring3.rotation.y += 0.25 * delta * speedMultiplier;

      // Core Breathing Scale
      const scaleBreath = 1 + Math.sin(elapsed * 2) * 0.03;
      coreMesh.scale.set(scaleBreath, scaleBreath, scaleBreath);
      wireMesh.scale.set(scaleBreath, scaleBreath, scaleBreath);

      // Orbital Node Kinematics
      nodeData.forEach((data, index) => {
        const mesh = nodeMeshes[index];
        if (!mesh) return;
        const angle = elapsed * data.speed * speedMultiplier + (index * Math.PI) / 2.5;
        mesh.position.x = Math.cos(angle) * data.distance;
        mesh.position.z = Math.sin(angle) * data.distance;
        mesh.position.y = Math.sin(angle * 2) * 0.4;
      });

      // Floating Dust
      dust.rotation.y = elapsed * 0.05;

      renderer.render(scene, camera);
    };

    animFrameIdRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      timer.dispose();
      window.removeEventListener('resize', onResize);
      domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();

      if (container.contains(domElement)) {
        container.removeChild(domElement);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[420px] rounded-3xl overflow-hidden ${className}`}>
      {/* 3D Canvas Mounting Container */}
      <div
        ref={mountRef}
        className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing"
      />

      {/* Top Left Spec Badge */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center gap-2">
        <div className="px-3 py-1.5 rounded-xl bg-[#090d1f]/80 border border-cyan-500/30 text-white text-[11px] font-mono backdrop-blur-md flex items-center gap-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>AQENIX Neural Matrix 3D</span>
          <span className="text-cyan-400 font-semibold">WebGL 2.0</span>
        </div>
      </div>

      {/* Sleek Collapsible Bottom Dock (Adheres to Three.js Ergonomic Bottom Dock Directives) */}
      {interactive && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-[540px] pointer-events-auto">
          {/* Collapse Toggle */}
          <div className="flex justify-center -mb-2">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="px-3 py-0.5 rounded-t-lg bg-[#0a0f26] border-t border-x border-cyan-500/30 text-[10px] font-mono text-cyan-300 hover:text-white flex items-center gap-1 transition-colors"
            >
              {isCollapsed ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              <span>{isCollapsed ? 'Show 3D Controls' : 'Hide Controls'}</span>
            </button>
          </div>

          {/* Unified Compact Glass Dock */}
          {!isCollapsed && (
            <div className="p-2.5 rounded-2xl bg-[#070b1e]/90 border border-cyan-500/30 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-2 text-xs">
              {/* Layer Selection */}
              <div className="flex items-center gap-1">
                {(['all', 'vectors', 'salary', 'ats'] as const).map((layer) => (
                  <button
                    key={layer}
                    onClick={() => setActiveLayer(layer)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                      activeLayer === layer
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20'
                        : 'text-neutral-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {layer === 'all' && 'All Systems'}
                    {layer === 'vectors' && 'Vector Node'}
                    {layer === 'salary' && 'Salary Parity'}
                    {layer === 'ats' && 'ATS Crystal'}
                  </button>
                ))}
              </div>

              {/* Speed Multiplier */}
              <div className="flex items-center gap-2 border-l border-white/10 pl-2">
                <button
                  onClick={() => setRotationSpeed((prev) => (prev >= 2 ? 0.5 : prev + 0.5))}
                  className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-mono text-cyan-300 flex items-center gap-1 border border-white/5"
                  title="Cycle Rotation Speed"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>{rotationSpeed}x</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
