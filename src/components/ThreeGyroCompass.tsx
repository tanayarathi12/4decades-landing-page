import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CareerId } from '../data/careersData';

interface ThreeGyroCompassProps {
  activeCareer: CareerId;
}

const CAREER_ANGLES: Record<CareerId, number> = {
  vc: 0,
  ib: Math.PI / 2,
  er: Math.PI,
  pw: (Math.PI * 3) / 2,
};

const CAREER_COLORS: Record<CareerId, string> = {
  vc: '#FF5A36',
  ib: '#3730A3',
  er: '#0D9488',
  pw: '#7C3AED',
};

export const ThreeGyroCompass: React.FC<ThreeGyroCompassProps> = ({ activeCareer }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<CareerId>(activeCareer);

  useEffect(() => {
    activeRef.current = activeCareer;
  }, [activeCareer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frameId = 0;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.2, 8.6);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Warm studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff6e5, 2.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff5a36, 2.2, 18);
    rimLight.position.set(-4, 3, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Outer Precision Gimbal Ring
    const outerRingGeo = new THREE.TorusGeometry(2.55, 0.045, 24, 120);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.78,
      roughness: 0.22,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, brassMat);
    rootGroup.add(outerRing);

    // 2. Middle Tilting Gimbal Ring
    const midRingGeo = new THREE.TorusGeometry(2.05, 0.038, 24, 100);
    const midMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.18,
    });
    const midRing = new THREE.Mesh(midRingGeo, midMat);
    midRing.rotation.x = Math.PI / 3;
    rootGroup.add(midRing);

    // 3. Inner Glowing Accent Ring
    const innerRingGeo = new THREE.TorusGeometry(1.52, 0.03, 24, 100);
    const innerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(CAREER_COLORS[activeCareer]),
      emissive: new THREE.Color(CAREER_COLORS[activeCareer]),
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.2,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerMat);
    innerRing.rotation.y = Math.PI / 4;
    rootGroup.add(innerRing);

    // 4. Central Magnetic Core + Dual-Cone Compass Needle
    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    const coreGeo = new THREE.OctahedronGeometry(0.45, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.9,
      roughness: 0.12,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    const needleNorthGeo = new THREE.ConeGeometry(0.14, 1.35, 16);
    const needleNorthMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(CAREER_COLORS[activeCareer]),
      emissive: new THREE.Color(CAREER_COLORS[activeCareer]),
      emissiveIntensity: 0.45,
      metalness: 0.4,
      roughness: 0.2,
    });
    const needleNorth = new THREE.Mesh(needleNorthGeo, needleNorthMat);
    needleNorth.position.y = 0.72;
    coreGroup.add(needleNorth);

    const needleSouthGeo = new THREE.ConeGeometry(0.12, 1.1, 16);
    const needleSouthMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.7,
      roughness: 0.3,
    });
    const needleSouth = new THREE.Mesh(needleSouthGeo, needleSouthMat);
    needleSouth.rotation.x = Math.PI;
    needleSouth.position.y = -0.62;
    coreGroup.add(needleSouth);

    // 5. Four Orbiting Career Satellites
    const careerIds: CareerId[] = ['vc', 'ib', 'er', 'pw'];
    const satellites: THREE.Mesh[] = [];
    const satGeo = new THREE.SphereGeometry(0.24, 28, 28);

    careerIds.forEach((id, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(CAREER_COLORS[id]),
        emissive: new THREE.Color(CAREER_COLORS[id]),
        emissiveIntensity: 0.28,
        metalness: 0.35,
        roughness: 0.2,
      });
      const sat = new THREE.Mesh(satGeo, mat);
      const angle = (idx * Math.PI) / 2;
      sat.position.set(Math.cos(angle) * 2.55, Math.sin(angle) * 2.55, 0);
      outerRing.add(sat);
      satellites.push(sat);
    });

    // 6. Floating Ambient Gold & Mint Dust
    const particleCount = 64;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.8 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd97706,
      size: 0.06,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const targetColor = new THREE.Color(CAREER_COLORS[activeCareer]);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const curId = activeRef.current;
      targetColor.set(CAREER_COLORS[curId]);

      innerMat.color.lerp(targetColor, 0.08);
      innerMat.emissive.lerp(targetColor, 0.08);
      needleNorthMat.color.lerp(targetColor, 0.08);
      needleNorthMat.emissive.lerp(targetColor, 0.08);
      rimLight.color.lerp(targetColor, 0.08);

      // Smooth gimbal motion
      outerRing.rotation.z = t * 0.12;
      outerRing.rotation.x = Math.sin(t * 0.3) * 0.22;

      midRing.rotation.y = t * 0.26;
      midRing.rotation.z = Math.cos(t * 0.25) * 0.35;

      innerRing.rotation.x = -t * 0.35;
      innerRing.rotation.y = t * 0.2;

      // Compass needle smoothly points toward the active career's bearing
      const targetAngle = CAREER_ANGLES[curId] + Math.sin(t * 1.4) * 0.06;
      coreGroup.rotation.z += (targetAngle - coreGroup.rotation.z) * 0.07;

      satellites.forEach((sat, idx) => {
        const isSel = careerIds[idx] === curId;
        const targetScale = isSel ? 1.45 : 0.85;
        sat.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });

      particles.rotation.y = t * 0.06;
      rootGroup.rotation.y += (mouseX - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (-mouseY - rootGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      outerRingGeo.dispose();
      midRingGeo.dispose();
      innerRingGeo.dispose();
      coreGeo.dispose();
      needleNorthGeo.dispose();
      needleSouthGeo.dispose();
      satGeo.dispose();
      pGeo.dispose();
      brassMat.dispose();
      midMat.dispose();
      innerMat.dispose();
      coreMat.dispose();
      needleNorthMat.dispose();
      needleSouthMat.dispose();
      pMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full pointer-events-none" aria-hidden="true" />;
};
