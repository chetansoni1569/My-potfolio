import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ========================================================
// THE WIZARD'S ARCHIVE — LIVING 3D FANTASY UNIVERSE
// Continuous Scroll-Driven 5-Stage Fantasy Journey:
// Scene 1: The Enchanted Forest (Hero)
// Scene 2: The Gothic Castle Approach & Towers (About)
// Scene 3: The Mysterious Sky Dimension & Portals (Education)
// Scene 4: The Ancient Library of Lore (Technical Skills)
// Scene 5: The Magical Laboratory & Moonlit Portal (Projects/Awards/Contact)
//
// With Flying Witches & Wizards, Flapping Ravens, Lightning Flashes,
// Floating Candles, and Moving Clouds.
// ========================================================

/**
 * Scroll Camera Controller
 * Glides smoothly through the 5 fantasy environments from Z:18 down to Z:-28
 */
function ScrollDimensionCamera() {
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state) => {
    const s = scrollRef.current;
    // Continuous smooth camera track across 46 units of 3D depth
    const targetZ = 16 - s * 42;
    const targetY = 1.8 + Math.sin(s * Math.PI) * 1.5;
    const targetX = Math.sin(s * Math.PI * 1.3) * 1.5;

    state.camera.position.z += (targetZ - state.camera.position.z) * 0.05;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.05;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.05;
    state.camera.rotation.y = -targetX * 0.035;
    state.camera.rotation.x = -s * 0.04;
  });

  return null;
}

/**
 * Atmospheric Lightning Controller
 * Occasionally illuminates the castle towers and sky with cool lavender/cyan flash
 */
function AtmosphericLightning() {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const flashState = useRef({ timer: 4, isFlashing: false, step: 0 });

  useFrame((_, delta) => {
    flashState.current.timer -= delta;
    if (flashState.current.timer <= 0 && !flashState.current.isFlashing) {
      flashState.current.isFlashing = true;
      flashState.current.step = 0;
    }

    if (flashState.current.isFlashing && lightRef.current) {
      flashState.current.step += delta;
      // Double flash burst (thunderstorm effect)
      if (flashState.current.step < 0.08) {
        lightRef.current.intensity = 2.4;
      } else if (flashState.current.step < 0.14) {
        lightRef.current.intensity = 0.4;
      } else if (flashState.current.step < 0.22) {
        lightRef.current.intensity = 1.8;
      } else {
        lightRef.current.intensity = 0;
        flashState.current.isFlashing = false;
        // Next flash in 7 to 13 seconds
        flashState.current.timer = 7 + Math.random() * 6;
      }
    }
  });

  return <directionalLight ref={lightRef} position={[-8, 16, -10]} color="#d8b4fe" intensity={0} />;
}

/**
 * Radiant Wizarding Moon with Atmospheric Lavender Halo
 */
function WizardingMoon() {
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (haloRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.03;
      haloRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group position={[14, 13, -34]}>
      {/* Full Moon Sphere */}
      <mesh>
        <sphereGeometry args={[4.2, 32, 32]} />
        <meshBasicMaterial color="#fef9c3" />
      </mesh>
      {/* Cool Moonlight Key Direction */}
      <directionalLight position={[0, 0, 0]} intensity={1.3} color="#e0f2fe" />
      <pointLight color="#fef9c3" intensity={2.0} distance={90} />

      {/* Atmospheric Inner Lavender Veil */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[5.5, 24, 24]} />
        <meshBasicMaterial color="#c4b5fd" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      {/* Atmospheric Outer Royal Purple Halo */}
      <mesh>
        <sphereGeometry args={[8.2, 24, 24]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.12} depthWrite={false} />
      </mesh>
    </group>
  );
}

/**
 * Moving Night Sky Clouds Drifting Through the Environment
 */
function WizardingClouds() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.03) * 5;
    }
  });

  return (
    <group ref={groupRef} position={[2, 10, -22]}>
      {[-16, -6, 6, 16].map((x, i) => (
        <mesh key={i} position={[x, Math.sin(i) * 1.5, 0]}>
          <planeGeometry args={[18, 5]} />
          <meshBasicMaterial color="#1f1838" transparent opacity={0.32} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Flying Raven with Naturally Flapping Wings
 */
function FlyingRaven({
  startX,
  startY,
  startZ,
  speed,
  scale = 0.8,
}: {
  startX: number;
  startY: number;
  startZ: number;
  speed: number;
  scale?: number;
}) {
  const ravenRef = useRef<THREE.Group>(null);
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ravenRef.current) {
      const t = state.clock.elapsedTime;
      const span = 45;
      ravenRef.current.position.x = ((startX + t * speed + span) % (span * 2)) - span;
      ravenRef.current.position.y = startY + Math.sin(t * 3.2 + startX) * 0.45;
    }
    const flap = Math.sin(state.clock.elapsedTime * 11) * 0.65;
    if (leftWing.current) leftWing.current.rotation.z = flap;
    if (rightWing.current) rightWing.current.rotation.z = -flap;
  });

  return (
    <group ref={ravenRef} position={[startX, startY, startZ]} scale={[scale, scale, scale]}>
      {/* Body */}
      <mesh>
        <sphereGeometry args={[0.15, 6, 6]} />
        <meshBasicMaterial color="#0b0d14" />
      </mesh>
      {/* Wings */}
      <mesh ref={leftWing} position={[-0.24, 0.04, 0]}>
        <planeGeometry args={[0.42, 0.18]} />
        <meshBasicMaterial color="#0b0d14" side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={rightWing} position={[0.24, 0.04, 0]}>
        <planeGeometry args={[0.42, 0.18]} />
        <meshBasicMaterial color="#0b0d14" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Animated Flying Witch / Wizard on Broomstick with Wand Spark and Tail Glow
 */
interface FlyingWizardProps {
  startX: number;
  startY: number;
  startZ: number;
  speed: number;
  direction?: 1 | -1;
  scale?: number;
  hatColor?: string;
  sparkColor?: string;
}

function FlyingWizard({
  startX,
  startY,
  startZ,
  speed,
  direction = 1,
  scale = 1,
  hatColor = '#241b3d',
  sparkColor = '#b99aff',
}: FlyingWizardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wandSparkRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      const span = 45;
      const curX = ((startX + t * speed * direction + span) % (span * 2)) - span;

      groupRef.current.position.x = curX;
      groupRef.current.position.y = startY + Math.sin(t * 2.2 + startX) * 0.55;
      groupRef.current.rotation.z = Math.sin(t * 2.2 + startX) * 0.08 * direction;
      groupRef.current.rotation.y = direction === 1 ? 0 : Math.PI;

      if (wandSparkRef.current) {
        wandSparkRef.current.intensity = 1.2 + Math.sin(t * 8 + startX) * 0.5;
      }
    }
  });

  return (
    <group ref={groupRef} position={[startX, startY, startZ]} scale={[scale, scale, scale]}>
      {/* Broomstick Handle */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 16]}>
        <cylinderGeometry args={[0.035, 0.045, 2.4, 6]} />
        <meshStandardMaterial color="#4a2e16" roughness={0.8} />
      </mesh>
      {/* Broom Twigs Tail */}
      <mesh position={[-1.05, -0.08, 0]} rotation={[0, 0, Math.PI / 12]}>
        <coneGeometry args={[0.2, 0.75, 7]} />
        <meshStandardMaterial color="#2d1c0b" roughness={0.9} />
      </mesh>
      {/* Cloaked Wizard Body */}
      <mesh position={[0.1, 0.28, 0]}>
        <coneGeometry args={[0.24, 0.75, 8]} />
        <meshStandardMaterial color="#160e28" roughness={0.7} />
      </mesh>
      {/* Head */}
      <mesh position={[0.14, 0.72, 0]}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshStandardMaterial color="#201538" />
      </mesh>
      {/* Pointed Hat Brim */}
      <mesh position={[0.15, 0.81, 0]} rotation={[0, 0, -Math.PI / 12]}>
        <cylinderGeometry args={[0.32, 0.32, 0.025, 10]} />
        <meshStandardMaterial color={hatColor} />
      </mesh>
      {/* Pointed Hat Cone */}
      <mesh position={[0.18, 1.05, 0]} rotation={[0, 0, -Math.PI / 10]}>
        <coneGeometry args={[0.18, 0.52, 8]} />
        <meshStandardMaterial color={hatColor} />
      </mesh>
      {/* Extended Wand */}
      <mesh position={[0.42, 0.42, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <cylinderGeometry args={[0.015, 0.015, 0.5, 4]} />
        <meshStandardMaterial color="#c4b5fd" />
      </mesh>
      {/* Wand Spark Light */}
      <group position={[0.62, 0.62, 0]}>
        <mesh>
          <sphereGeometry args={[0.05, 6, 6]} />
          <meshBasicMaterial color={sparkColor} />
        </mesh>
        <pointLight ref={wandSparkRef} color={sparkColor} intensity={1.5} distance={5} />
      </group>
      {/* Broom Tail Glow */}
      <pointLight position={[-1.2, -0.1, 0]} color="#f59e0b" intensity={0.7} distance={3.5} />
    </group>
  );
}

// ========================================================
// SCENE 1 — THE ENCHANTED FOREST (Hero Opening)
// ========================================================
function Scene1EnchantedForest() {
  return (
    <group position={[0, -1.8, 14]}>
      {/* Forest Ground Bed with Moving Mist */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[45, 20]} />
        <meshStandardMaterial color="#0c0d1c" roughness={0.95} />
      </mesh>

      {/* Ancient Twisted Trees on Left Flank */}
      {[-5.8, -4.5].map((x, i) => (
        <group key={`left-${i}`} position={[x, 0, i * 4 - 2]}>
          <mesh position={[0, 2.8, 0]}>
            <cylinderGeometry args={[0.35, 0.65, 5.8, 8]} />
            <meshStandardMaterial color="#1a1426" roughness={0.9} />
          </mesh>
          <mesh position={[0.2, 5.6, 0.2]}>
            <sphereGeometry args={[1.8, 8, 8]} />
            <meshBasicMaterial color="#37225c" transparent opacity={0.8} />
          </mesh>
          <mesh position={[-0.3, 6.2, 0]}>
            <sphereGeometry args={[1.3, 8, 8]} />
            <meshBasicMaterial color="#477F83" transparent opacity={0.4} />
          </mesh>
        </group>
      ))}

      {/* Ancient Twisted Trees on Right Flank */}
      {[5.8, 4.5].map((x, i) => (
        <group key={`right-${i}`} position={[x, 0, i * 4 - 2]}>
          <mesh position={[0, 2.8, 0]}>
            <cylinderGeometry args={[0.35, 0.65, 5.8, 8]} />
            <meshStandardMaterial color="#1a1426" roughness={0.9} />
          </mesh>
          <mesh position={[-0.2, 5.6, 0]}>
            <sphereGeometry args={[1.8, 8, 8]} />
            <meshBasicMaterial color="#37225c" transparent opacity={0.8} />
          </mesh>
          <mesh position={[0.3, 6.2, -0.2]}>
            <sphereGeometry args={[1.3, 8, 8]} />
            <meshBasicMaterial color="#7757A8" transparent opacity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Glowing Bioluminescent Forest Mushrooms */}
      {[
        { x: -3.8, z: 1, c: '#477F83' },
        { x: -4.2, z: 3, c: '#B9A4E8' },
        { x: 3.8, z: 0, c: '#C5A66A' },
        { x: 4.2, z: 2.5, c: '#477F83' },
      ].map((shroom, i) => (
        <group key={i} position={[shroom.x, 0, shroom.z]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.03, 0.05, 0.4, 6]} />
            <meshStandardMaterial color="#2d2244" />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <sphereGeometry args={[0.16, 7, 7, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshBasicMaterial color={shroom.c} />
          </mesh>
          <pointLight position={[0, 0.5, 0]} color={shroom.c} intensity={0.4} distance={3} />
        </group>
      ))}
    </group>
  );
}

// ========================================================
// SCENE 2 — THE GOTHIC CASTLE APPROACH (About Section)
// ========================================================
function Scene2GothicCastle() {
  return (
    <group position={[0, -2.5, 3]}>
      {/* Great Hall Castle Foundation */}
      <mesh position={[0, 3.5, -4]}>
        <boxGeometry args={[16, 7, 8]} />
        <meshStandardMaterial color="#181a2e" roughness={0.88} />
      </mesh>
      {/* Great Hall Pitched Roof */}
      <mesh position={[0, 7.8, -4]}>
        <coneGeometry args={[6.5, 3.2, 4]} />
        <meshStandardMaterial color="#251c3d" roughness={0.8} />
      </mesh>

      {/* Warm Illuminated Castle Windows */}
      {[-4, -2, 0, 2, 4].map((x, i) => (
        <group key={i} position={[x, 3.6, 0.05]}>
          <mesh>
            <planeGeometry args={[0.5, 0.9]} />
            <meshBasicMaterial color="#fef08a" />
          </mesh>
          <pointLight color="#f59e0b" intensity={0.4} distance={4} />
        </group>
      ))}

      {/* Tall Castle Towers on Flanks */}
      {/* Left Tower */}
      <group position={[-7.5, 0, -2]}>
        <mesh position={[0, 5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 10, 8]} />
          <meshStandardMaterial color="#1a1c32" roughness={0.85} />
        </mesh>
        <mesh position={[0, 11.2, 0]}>
          <coneGeometry args={[2.0, 4.2, 8]} />
          <meshStandardMaterial color="#2e214d" roughness={0.7} />
        </mesh>
        {/* Tower Window */}
        <mesh position={[0, 7.5, 1.7]}>
          <planeGeometry args={[0.4, 0.7]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>
        <pointLight position={[0, 7.5, 1.8]} color="#f59e0b" intensity={0.6} distance={4} />
      </group>

      {/* Right Tower */}
      <group position={[7.5, 0, -2]}>
        <mesh position={[0, 5, 0]}>
          <cylinderGeometry args={[1.6, 1.8, 10, 8]} />
          <meshStandardMaterial color="#1a1c32" roughness={0.85} />
        </mesh>
        <mesh position={[0, 11.2, 0]}>
          <coneGeometry args={[2.0, 4.2, 8]} />
          <meshStandardMaterial color="#2e214d" roughness={0.7} />
        </mesh>
        {/* Tower Window */}
        <mesh position={[0, 7.5, 1.7]}>
          <planeGeometry args={[0.4, 0.7]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>
        <pointLight position={[0, 7.5, 1.8]} color="#f59e0b" intensity={0.6} distance={4} />
      </group>
    </group>
  );
}

// ========================================================
// SCENE 3 — THE MYSTERIOUS SKY WORLD (Education)
// ========================================================
function Scene3MysteriousSky() {
  const portalRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (portalRef.current) {
      portalRef.current.rotation.z = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <group position={[0, 0, -7]}>
      {/* Floating Sky Island Base */}
      <group position={[-5.5, -0.5, 0]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[2.8, 1.5, 1.2, 8]} />
          <meshStandardMaterial color="#1d1e34" roughness={0.9} />
        </mesh>
        <mesh position={[0, -1.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[1.5, 1.8, 6]} />
          <meshStandardMaterial color="#131424" roughness={0.95} />
        </mesh>
        {/* Glowing Prismatic Crystal Cluster */}
        <mesh position={[0.5, 0.8, 0]}>
          <coneGeometry args={[0.2, 1.1, 5]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
        </mesh>
        <pointLight position={[0.5, 0.9, 0]} color="#38bdf8" intensity={0.7} distance={5} />
      </group>

      {/* Secondary Floating Island */}
      <group position={[5.5, 0.8, -2]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[2.6, 1.4, 1.2, 8]} />
          <meshStandardMaterial color="#1d1e34" roughness={0.9} />
        </mesh>
        <mesh position={[0, -1.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[1.4, 1.8, 6]} />
          <meshStandardMaterial color="#131424" roughness={0.95} />
        </mesh>
        {/* Glowing Lavender Crystal */}
        <mesh position={[-0.4, 0.8, 0]}>
          <coneGeometry args={[0.22, 1.0, 5]} />
          <meshStandardMaterial color="#b99aff" emissive="#b99aff" emissiveIntensity={0.8} />
        </mesh>
        <pointLight position={[-0.4, 0.9, 0]} color="#b99aff" intensity={0.6} distance={4} />
      </group>

      {/* Rotating Celestial Spell Portal in Distance */}
      <group ref={portalRef} position={[0, 3.8, -6]}>
        <mesh>
          <ringGeometry args={[2.0, 2.3, 30]} />
          <meshBasicMaterial color="#c5a66a" side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
        <mesh>
          <ringGeometry args={[1.4, 1.7, 24]} />
          <meshBasicMaterial color="#38bdf8" side={THREE.DoubleSide} transparent opacity={0.75} />
        </mesh>
      </group>
      <pointLight position={[0, 3.8, -5]} color="#7c3aed" intensity={1.5} distance={12} />
    </group>
  );
}

// ========================================================
// SCENE 4 — THE ANCIENT LIBRARY (Technical Skills)
// ========================================================
function Scene4AncientLibrary() {
  const booksRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (booksRef.current) {
      const t = state.clock.elapsedTime;
      booksRef.current.children.forEach((b, i) => {
        b.position.y = Math.sin(t * 1.5 + i * 1.2) * 0.2;
      });
    }
  });

  return (
    <group position={[0, -0.5, -16]}>
      {/* Tall Wooden Arched Bookshelves on Left */}
      <group position={[-5.8, 1.5, 0]}>
        <mesh>
          <boxGeometry args={[1.8, 8, 4]} />
          <meshStandardMaterial color="#221812" roughness={0.8} />
        </mesh>
        {/* Bookshelf Shelves */}
        {[-2.5, -0.8, 0.8, 2.5].map((y, i) => (
          <mesh key={i} position={[0.2, y, 0]}>
            <boxGeometry args={[1.9, 0.12, 3.8]} />
            <meshStandardMaterial color="#3d2a1d" />
          </mesh>
        ))}
      </group>

      {/* Tall Wooden Arched Bookshelves on Right */}
      <group position={[5.8, 1.5, 0]}>
        <mesh>
          <boxGeometry args={[1.8, 8, 4]} />
          <meshStandardMaterial color="#221812" roughness={0.8} />
        </mesh>
        {/* Bookshelf Shelves */}
        {[-2.5, -0.8, 0.8, 2.5].map((y, i) => (
          <mesh key={i} position={[-0.2, y, 0]}>
            <boxGeometry args={[1.9, 0.12, 3.8]} />
            <meshStandardMaterial color="#3d2a1d" />
          </mesh>
        ))}
      </group>

      {/* Levitating Antique Books in the Library Space */}
      <group ref={booksRef} position={[0, 2.2, 0]}>
        {[
          { x: -2.5, z: 1, rot: [0.2, 0.3, -0.1], col: '#581c87' },
          { x: 2.8, z: -1, rot: [-0.2, -0.4, 0.15], col: '#1e3a8a' },
          { x: -0.5, z: -2, rot: [0.1, -0.2, 0.1], col: '#831843' },
        ].map((book, i) => (
          <group key={i} position={[book.x, 0, book.z]} rotation={book.rot as [number, number, number]}>
            <mesh>
              <boxGeometry args={[0.7, 0.1, 0.9]} />
              <meshStandardMaterial color={book.col} roughness={0.6} />
            </mesh>
            <mesh position={[0.02, 0, 0]}>
              <boxGeometry args={[0.66, 0.08, 0.86]} />
              <meshBasicMaterial color="#fef3c7" />
            </mesh>
            <pointLight color="#c5a66a" intensity={0.4} distance={2.5} />
          </group>
        ))}
      </group>
    </group>
  );
}

// ========================================================
// SCENE 5 — THE MAGICAL LABORATORY & PORTAL (Projects/Contact)
// ========================================================
function Scene5MagicalLaboratory() {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringsRef.current) {
      const t = state.clock.elapsedTime;
      ringsRef.current.children[0].rotation.x = t * 0.7;
      ringsRef.current.children[1].rotation.y = -t * 0.9;
    }
  });

  return (
    <group position={[0, -0.8, -26]}>
      {/* Alchemical Pedestal Left with Glowing Liquid Flasks */}
      <group position={[-4.5, 0, 0]}>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 1.6, 8]} />
          <meshStandardMaterial color="#1f1830" roughness={0.85} />
        </mesh>
        {/* Glowing Emerald Potion Flask */}
        <mesh position={[-0.3, 1.8, 0]}>
          <sphereGeometry args={[0.22, 8, 8]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
        <pointLight position={[-0.3, 1.8, 0]} color="#10b981" intensity={0.6} distance={3.5} />
        {/* Glowing Amethyst Potion Flask */}
        <mesh position={[0.3, 1.8, 0.2]}>
          <coneGeometry args={[0.18, 0.45, 7]} />
          <meshBasicMaterial color="#d946ef" />
        </mesh>
        <pointLight position={[0.3, 1.8, 0.2]} color="#d946ef" intensity={0.6} distance={3.5} />
      </group>

      {/* Alchemical Pedestal Right */}
      <group position={[4.5, 0, 0]}>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 1.6, 8]} />
          <meshStandardMaterial color="#1f1830" roughness={0.85} />
        </mesh>
        {/* Glowing Cyan Potion Vial */}
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.5, 7]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
        <pointLight position={[0, 1.8, 0]} color="#38bdf8" intensity={0.6} distance={3.5} />
      </group>

      {/* Rotating Concentric Alchemical Brass Rings */}
      <group ref={ringsRef} position={[0, 3.2, 0]}>
        <mesh>
          <ringGeometry args={[1.8, 1.95, 24]} />
          <meshBasicMaterial color="#c5a66a" side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <ringGeometry args={[1.4, 1.55, 24]} />
          <meshBasicMaterial color="#7c3aed" side={THREE.DoubleSide} />
        </mesh>
      </group>
      <pointLight position={[0, 3.2, 0]} color="#c5a66a" intensity={0.8} distance={8} />
    </group>
  );
}

/**
 * Floating Sky Candles Clustered in the Open World
 */
function GlobalFloatingCandles() {
  const candlesGroup = useRef<THREE.Group>(null);

  const candles = useMemo(() => {
    return [
      { x: -4.5, y: 3.5, z: 12 },
      { x: 4.8, y: 4.2, z: 10 },
      { x: -3.5, y: 4.0, z: 2 },
      { x: 3.8, y: 3.8, z: 0 },
      { x: -2.8, y: 4.6, z: -8 },
      { x: 2.8, y: 4.2, z: -10 },
      { x: -1.5, y: 5.0, z: -18 },
      { x: 1.8, y: 4.8, z: -20 },
    ];
  }, []);

  useFrame((state) => {
    if (candlesGroup.current) {
      const t = state.clock.elapsedTime;
      candlesGroup.current.children.forEach((c, i) => {
        c.position.y = candles[i].y + Math.sin(t * 1.6 + i) * 0.2;
      });
    }
  });

  return (
    <group ref={candlesGroup}>
      {candles.map((c, i) => (
        <group key={i} position={[c.x, c.y, c.z]}>
          <mesh>
            <cylinderGeometry args={[0.035, 0.04, 0.42, 6]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.042, 6, 6]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>
          <pointLight position={[0, 0.28, 0]} color="#f59e0b" intensity={0.4} distance={3} />
        </group>
      ))}
    </group>
  );
}

// ========================================================
// MAIN LIVING 3D FANTASY UNIVERSE
// ========================================================
export default function CastleScene() {
  return (
    <Canvas
      camera={{ position: [0, 2.0, 16], fov: 58 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      {/* Deep Midnight Blue / Royal Purple Sky Atmosphere */}
      <color attach="background" args={['#0e1326']} />

      {/* Cinematic Continuous Scroll Navigation */}
      <ScrollDimensionCamera />

      {/* Atmospheric Lighting & Storm Controller */}
      <ambientLight intensity={0.65} color="#25173d" />
      <directionalLight position={[12, 14, -6]} intensity={1.1} color="#c4b5fd" />
      <directionalLight position={[-10, 6, -8]} intensity={0.35} color="#38bdf8" />
      <AtmosphericLightning />

      {/* Celestial Moon & Night Sky Clouds */}
      <WizardingMoon />
      <WizardingClouds />

      {/* ========================================================
          THE 5 CONTINUOUS SCENE ENVIRONMENTS ALONG SCROLL AXIS
         ======================================================== */}
      {/* 1. The Enchanted Forest (Hero Opening, Z: 14 to 8) */}
      <Scene1EnchantedForest />

      {/* 2. The Gothic Castle Approach & Towers (About, Z: 8 to 0) */}
      <Scene2GothicCastle />

      {/* 3. The Mysterious Sky World & Portals (Education, Z: 0 to -8) */}
      <Scene3MysteriousSky />

      {/* 4. The Ancient Library of Lore (Technical Skills, Z: -8 to -18) */}
      <Scene4AncientLibrary />

      {/* 5. The Magical Laboratory & Moonlit Arch (Projects & Beyond, Z: -18 to -28) */}
      <Scene5MagicalLaboratory />

      {/* Global Floating Candles */}
      <GlobalFloatingCandles />

      {/* ========================================================
          FLYING WITCHES AND WIZARDS (Mandatory continuous motion)
         ======================================================== */}
      {/* 1. Moon Crosser (Left to Right, High Altitude) */}
      <FlyingWizard
        startX={-24}
        startY={13.0}
        startZ={-30}
        speed={1.9}
        scale={0.85}
        direction={1}
        hatColor="#1c1132"
        sparkColor="#fef08a"
      />

      {/* 2. Castle Spire Cruiser (Right to Left, Mid Altitude) */}
      <FlyingWizard
        startX={22}
        startY={6.2}
        startZ={1}
        speed={2.4}
        scale={1.1}
        direction={-1}
        hatColor="#2b1442"
        sparkColor="#b99aff"
      />

      {/* 3. Forest Canopy Glider (Left to Right, Foreground) */}
      <FlyingWizard
        startX={-18}
        startY={3.2}
        startZ={12}
        speed={2.2}
        scale={1.05}
        direction={1}
        hatColor="#13172e"
        sparkColor="#38bdf8"
      />

      {/* 4. Sky Portal Cruiser (Right to Left) */}
      <FlyingWizard
        startX={16}
        startY={7.5}
        startZ={-12}
        speed={1.8}
        scale={0.75}
        direction={-1}
        hatColor="#1f1435"
        sparkColor="#fbbf24"
      />

      {/* 5. Library Vault Sweeper (Left to Right) */}
      <FlyingWizard
        startX={-12}
        startY={5.2}
        startZ={-20}
        speed={2.5}
        scale={0.8}
        direction={1}
        hatColor="#291a45"
        sparkColor="#c4b5fd"
      />

      {/* Flying Ravens With Flapping Wings */}
      <FlyingRaven startX={-15} startY={8.5} startZ={10} speed={3.4} scale={0.75} />
      <FlyingRaven startX={12} startY={6.0} startZ={-4} speed={2.8} scale={0.65} />

      {/* Cinematic Depth Fog */}
      <fog attach="fog" args={['#0e1326', 10, 56]} />
    </Canvas>
  );
}